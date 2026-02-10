import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import { users } from "@shared/schema"; // Ensure user types are available if needed

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  // Protected Analyze Endpoint
  app.post(api.analyze.submit.path, isAuthenticated, async (req, res) => {
    try {
      const { text } = api.analyze.submit.input.parse(req.body);
      
      // 1. Construct prompt for OpenAI
      const prompt = `
        Analyze the following human-written text for unconscious bias.
        
        Text to analyze:
        "${text}"

        Your task:
        1. Identify any bias present (Gender, Tone, Cultural, Authority, Socio-linguistic, etc.).
        2. Assign a Bias Score (0-100, where 0 is neutral/unbiased and 100 is highly biased).
        3. Explain WHY it is biased and who it affects.
        4. Suggest 3 rewritten versions: Neutral, Inclusive, and Professional.

        Return valid JSON in this format:
        {
          "biasScore": number,
          "detectedBiases": [
            { "type": "string", "explanation": "string", "affectedGroup": "string", "highlight": "string (exact phrase from text)" }
          ],
          "rewrittenVersions": {
            "neutral": "string",
            "inclusive": "string",
            "professional": "string"
          }
        }
      `;

      // 2. Call OpenAI
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: "You are an expert AI bias detector and DEI consultant." },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("Failed to get response from AI");
      }

      const result = JSON.parse(content);

      // 3. Save to database
      const userId = (req.user as any).claims.sub; // User ID from Replit Auth
      
      const analysis = await storage.createAnalysis({
        userId,
        originalText: text,
        biasScore: result.biasScore,
        detectedBiases: result.detectedBiases,
        rewrittenVersions: result.rewrittenVersions,
      });

      // 4. Return result
      res.json({
        biasScore: result.biasScore,
        detectedBiases: result.detectedBiases,
        rewrittenVersions: result.rewrittenVersions,
      });

    } catch (err) {
      console.error("Analysis failed:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Analysis failed" });
    }
  });

  // Get User's Analyses History
  app.get(api.analyses.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const history = await storage.getAnalysesByUserId(userId);
    res.json(history);
  });

  // Get Single Analysis
  app.get(api.analyses.get.path, isAuthenticated, async (req, res) => {
    const id = Number(req.params.id);
    const userId = (req.user as any).claims.sub;
    
    const analysis = await storage.getAnalysis(id);
    
    if (!analysis) {
      return res.status(404).json({ message: "Analysis not found" });
    }
    
    // Security check: ensure user owns this analysis
    if (analysis.userId !== userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    res.json(analysis);
  });

  return httpServer;
}
