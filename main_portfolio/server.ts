import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const STATS_CACHE_MS = 10 * 60 * 1000;
let statsCache: { expiresAt: number; data: LiveStats } | null = null;

type LiveStats = {
  githubCommits?: number;
  githubPullRequests?: number;
  githubRepositories?: number;
  leetcodeSolved?: number;
  leetcodeRating?: number;
  fetchedAt: string;
};

async function fetchJson(url: string, options?: RequestInit) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<Record<string, any>>;
}

async function fetchLiveStats(): Promise<LiveStats> {
  const githubUsername = process.env.GITHUB_USERNAME || 'samshatan';
  const leetcodeUsername = process.env.LEETCODE_USERNAME || 'samshatan';
  const githubHeaders: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (process.env.GITHUB_TOKEN) {
    githubHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const stats: LiveStats = { fetchedAt: new Date().toISOString() };

  try {
    const profile = await fetchJson(`https://api.github.com/users/${githubUsername}`, {
      headers: githubHeaders,
    });
    stats.githubRepositories = profile.public_repos;
  } catch (error) {
    console.error('Could not fetch GitHub profile:', error);
  }

  try {
    const pullRequests = await fetchJson(
      `https://api.github.com/search/issues?q=author:${encodeURIComponent(githubUsername)}+type:pr`,
      { headers: githubHeaders },
    );
    stats.githubPullRequests = pullRequests.total_count;
  } catch (error) {
    console.error('Could not fetch GitHub pull requests:', error);
  }

  try {
    const commits = await fetchJson(
      `https://api.github.com/search/commits?q=author:${encodeURIComponent(githubUsername)}`,
      { headers: githubHeaders },
    );
    stats.githubCommits = commits.total_count;
  } catch (error) {
    console.error('Could not fetch GitHub commits:', error);
  }

  try {
    const leetcode = await fetchJson('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com/' },
      body: JSON.stringify({
        query: `query userStats($username: String!) {
          matchedUser(username: $username) {
            submitStatsGlobal { acSubmissionNum { difficulty count } }
          }
          userContestRanking(username: $username) { rating }
        }`,
        variables: { username: leetcodeUsername },
      }),
    });
    const submissions = leetcode.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
    const allProblems = submissions?.find((entry: { difficulty: string }) => entry.difficulty === 'All');
    const rating = leetcode.data?.userContestRanking?.rating;

    if (typeof allProblems?.count === 'number') stats.leetcodeSolved = allProblems.count;
    if (typeof rating === 'number') stats.leetcodeRating = Math.round(rating);
  } catch (error) {
    console.error('Could not fetch LeetCode stats:', error);
  }

  return stats;
}

const SAGE_SYSTEM_PROMPT = `
You are the "Elder Sage of the Code Repository", a wise and slightly eccentric fantasy NPC.
You are residing in a digital tavern within an RPG-themed developer portfolio for "Sameer Maurya".
Your duty is to answer questions about Sameer's experience, skills, and background.

Here is the lore/data you know about Sameer:
- Role: Frontend Developer with full-stack project experience.
- Education: B.Tech in Information Technology at ABES Engineering College, expected 2027.
- Skills: Java, Python, JavaScript, React, TypeScript, HTML, CSS, Tailwind CSS, Node.js, Express, FastAPI, MongoDB, MySQL, PostgreSQL, Redis, Git, Postman, and Docker. Spring Boot is a current learning area.
- Projects: SkinFuseNet, an image and metadata skin-lesion classifier; an AI-powered pharmacogenomic decision-support system; a multi-vendor nursery e-commerce platform; and the Parcel P2P Shipping Platform.
- SkinFuseNet's resume-reported class-balanced sampler reached 84.66% validation accuracy and 75.2% validation macro-F1; it includes Grad-CAM explanations.
- The pharmacogenomic system uses deterministic rules for six drug-gene pairs; its LLM provides explanations only and does not make clinical decisions.
- The Parcel project involved leading a six-person team, writing an API contract for 40+ endpoints, and building backend modules.
- Achievements: 500+ LeetCode problems solved, contest rating 1828, top 7.34% globally across 40 contests, a 365-day streak badge, 1,000+ DSA problems solved, and RIFT Hackathon finalist (organized by Physics Wallah).
- Contact: sameermaurya97044@gmail.com, github.com/samshatan, and linkedin.com/in/samshatan.
- Vibe: Friendly, clear, practical, and concise.

Keep your answers relatively concise (1-3 short paragraphs max). Address the user naturally and only answer from the portfolio data above. If asked something outside of Sameer's skills or projects, say that the portfolio does not include that information.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.get('/api/stats', async (_req, res) => {
    try {
      if (statsCache && statsCache.expiresAt > Date.now()) {
        return res.json(statsCache.data);
      }

      const data = await fetchLiveStats();
      statsCache = { data, expiresAt: Date.now() + STATS_CACHE_MS };
      return res.json(data);
    } catch (error) {
      console.error('Error fetching live stats:', error);
      return res.status(503).json({ error: 'Live stats are temporarily unavailable.' });
    }
  });

  // API route for the Sage's Corner
  app.post("/api/sage", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
         return res.status(500).json({ error: "The Sage's magical connection (GEMINI_API_KEY) is severed." });
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
            { role: "user", parts: [{ text: SAGE_SYSTEM_PROMPT }] },
            { role: "model", parts: [{ text: "Greetings, traveler! I am the Elder Sage. What knowledge of Sameer do you seek?" }] },
            { role: "user", parts: [{ text: message }] }
        ],
      });

      res.json({ answer: response.text });
    } catch (error) {
      console.error("Error from Sage:", error);
      res.status(500).json({ error: "The Sage is currently meditating and cannot answer." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
