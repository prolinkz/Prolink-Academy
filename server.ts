import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GoogleGenAI client to prevent crashing if the key is not set
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// AI Chat Endpoint for Prolink Academy Advisor
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, type } = req.body;
    
    let ai;
    try {
      ai = getAiClient();
    } catch (keyErr: any) {
      // Graceful fallback for demo purposes if the user hasn't configured the key
      return res.status(200).json({
        text: `### 🚀 Prolink Academy Offline Advisor Mode

Your application is running beautifully, but the **GEMINI_API_KEY** secret has not been configured in your Secrets panel yet! 

To get a real response from Gemini 3.5:
1. Click **Settings > Secrets** in the AI Studio UI.
2. Add your \`GEMINI_API_KEY\` value.
3. Refresh the app to chat dynamically!

In the meantime, as a preview, here is a helpful guide to **Prolink Academy** programs:

*   **Programming & CS**: Become a full-stack master learning Python, React, and Node.js.
*   **Artificial Intelligence**: Gain practical skills in prompting, fine-tuning, and LLM orchestration.
*   **Digital Marketing**: Master SEO, Content Strategy, and Ads to scale businesses.
*   **Freelancing**: Learn how to successfully bid and land high-paying contracts on Upwork & Fiverr.

*Would you like to know more about our enrollment process or standard course syllabus? Feel free to ask!*`
      });
    }

    // Convert history into Google GenAI format
    const formattedContents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        formattedContents.push({
          role: h.role,
          parts: [{ text: h.content }]
        });
      });
    }
    
    // Add current user message
    formattedContents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    // Custom system instructions based on selection type
    let roleInstruction = "You are the friendly, expert Prolink Academy AI Student Advisor. You have deep knowledge in: Computer Science, Programming (Python, JavaScript, React, Node.js, C++, Java), WordPress, Graphic Design, Digital Marketing, Artificial Intelligence, Freelancing, Office Automation, and Career Counseling. Keep your style professional, highly educational, inspiring, and friendly. Always use clean markdown headers, bullet points, and code blocks for formatting.";
    
    if (type === "homework") {
      roleInstruction += " Specifically, the user is seeking Homework Help. Break down concepts step-by-step. Do not just give direct answers; explain the reasoning, formulas, and logic so the student actually learns. Include examples.";
    } else if (type === "programming") {
      roleInstruction += " Specifically, the user is seeking Coding/Programming Assistance. Provide elegant, clean code snippets. Point out potential bugs, explain the complexity, and suggest best practices.";
    } else if (type === "resume") {
      roleInstruction += " Specifically, the user is seeking Career Guidance and Resume/CV Builder advice. Suggest professional achievements structure, template improvements, key industry skills, action verbs, and interview preparation questions.";
    } else if (type === "planner") {
      roleInstruction += " Specifically, the user is seeking a custom Study Planner. Ask or deduce their daily available hours and goals, and build a highly structured, week-by-week timeline with realistic study milestones and resource recommendations.";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: roleInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I am here to support your learning journey! Could you please expand on your question?";
    res.json({ text: reply });

  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ 
      error: err.message || "An error occurred while generating response.",
      text: "I encountered an error connecting to the AI brain. Please check your network connection or verify your API key configurations under Settings > Secrets."
    });
  }
});

// Configure Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
