import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Set up JSON parsing with a decent limit
app.use(express.json({ limit: "5mb" }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. AI features will fail.");
}

const ai = new GoogleGenAI({
  apiKey: apiKey || "MOCK_KEY",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// JSON Schema for the structured Gemini response matching the CareerReport type
const reportSchema = {
  type: Type.OBJECT,
  properties: {
    careerDNA: { 
      type: Type.STRING, 
      description: "Must be exactly one of: 'Builder', 'Creator', 'Leader', or 'Strategist' representing their primary career archetype." 
    },
    dnaDescription: { 
      type: Type.STRING, 
      description: "A highly empowering 1-2 sentence description explaining why they fit this core career DNA based on their responses." 
    },
    personalityInsights: {
      type: Type.OBJECT,
      properties: {
        strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-4 actionable strengths" },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-4 constructive weaknesses with developmental framing" },
        learningStyle: { type: Type.STRING, description: "Description of how they acquire skills best (e.g., visual, hands-on, conceptual)" },
        workStyle: { type: Type.STRING, description: "How they operate in professional environments based on preferences" },
        communicationStyle: { type: Type.STRING, description: "How they communicate with team members based on introvert/extrovert/ambivert" }
      },
      required: ["strengths", "weaknesses", "learningStyle", "workStyle", "communicationStyle"]
    },
    careers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "A highly specific career name relevant for Indian students (e.g., Full Stack Engineer, UX Designer, Investment Banker, Startup Founder, Civil Servant)" },
          matchPercentage: { type: Type.INTEGER, description: "Match score between 70 and 99" },
          whyItFits: { type: Type.STRING, description: "1-2 sentences explaining why this fits their profile" },
          futureDemand: { type: Type.STRING, description: "Must be exactly 'Very High', 'High', 'Medium', or 'Low'" },
          aiAutomationRisk: { type: Type.STRING, description: "Risk estimate with percentage and brief context e.g., 'Low (15%): Creative & strategic reasoning required'" },
          growthPotential: { type: Type.STRING, description: "Short description of upward mobility and opportunities in the Indian business landscape" }
        },
        required: ["name", "matchPercentage", "whyItFits", "futureDemand", "aiAutomationRisk", "growthPotential"]
      },
      description: "Provide exactly 5 of the top recommended careers"
    },
    salaryProjection: {
      type: Type.OBJECT,
      properties: {
        age21: { type: Type.STRING, description: "Salary/stipend index at age 21 in India, specify per-annum ranges in Lakhs e.g., '₹5L - ₹8L per annum' or equivalent" },
        age25: { type: Type.STRING, description: "Salary index at age 25 in India, showing standard progression e.g., '₹12L - ₹18L per annum'" },
        age30: { type: Type.STRING, description: "Salary index at age 30 in India, showing leadership/advanced tier e.g., '₹35L - ₹50L per annum' or exponential growth" }
      },
      required: ["age21", "age25", "age30"]
    },
    futureDemand: {
      type: Type.OBJECT,
      properties: {
        level: { type: Type.STRING, description: "Must be exactly 'Very High', 'High', 'Medium', or 'Low' representing the aggregate future demand" },
        explanation: { type: Type.STRING, description: "Deep analysis of the sector's growth in the Indian and global markets over the next 10 years" }
      },
      required: ["level", "explanation"]
    },
    roadmap: {
      type: Type.OBJECT,
      properties: {
        currentStage: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Current Stage (e.g., Class 11 Science, Undergrad, etc.)" },
            description: { type: Type.STRING, description: "Actionable academic/exploratory advice for their present situation" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        skillDevelopment: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Core Skills to Build (e.g., Python Programming, Financial Analysis, etc.)" },
            description: { type: Type.STRING, description: "Specific learning paths, courses, or technical details" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        projects: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Practical Projects (e.g., building an app, writing a business paper)" },
            description: { type: Type.STRING, description: "Highly specific hands-on project ideas they can execute to build a portfolio" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        internships: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Internships & Work Experience" },
            description: { type: Type.STRING, description: "How to find early opportunities (interviews, networking, platforms like Internshala, LinkedIn)" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        educationPath: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Higher Education & Certifications" },
            description: { type: Type.STRING, description: "Recommended degrees (BTech, BCom, MBA etc.) or certifications (CFA, Google UX, etc.) in the Indian university scope" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        professionalGrowth: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Early Career Positioning" },
            description: { type: Type.STRING, description: "Tips on getting placed, leveraging alumni or setting up a freelance practice/agency" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        },
        advancedOpportunities: {
          type: Type.OBJECT,
          properties: {
            stage: { type: Type.STRING },
            title: { type: Type.STRING, description: "Advanced Scaling & Leadership" },
            description: { type: Type.STRING, description: "Scaling up: starting a business, high-level specialization, managing teams, global transition" },
            milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["stage", "title", "description", "milestones"]
        }
      },
      required: [
        "currentStage",
        "skillDevelopment",
        "projects",
        "internships",
        "educationPath",
        "professionalGrowth",
        "advancedOpportunities"
      ]
    },
    actionPlan: {
      type: Type.OBJECT,
      properties: {
        immediateActions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Must list exactly 5 high-impact, immediate actions the student can take TODAY." },
        learningRecommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 actionable online learning / textbook paths" },
        skillBuildingActivities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 actionable exercises" },
        practicalTasks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 actionable tasks" }
      },
      required: ["immediateActions", "learningRecommendations", "skillBuildingActivities", "practicalTasks"]
    },
    resources: {
      type: Type.OBJECT,
      properties: {
        books: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } }, required: ["name", "description"] } },
        youtube: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } }, required: ["name", "description"] } },
        websites: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } }, required: ["name", "description"] } },
        tools: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } }, required: ["name", "description"] } },
        communities: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, description: { type: Type.STRING } }, required: ["name", "description"] } }
      },
      required: ["books", "youtube", "websites", "tools", "communities"],
      description: "Provide 2 resources per category. YouTube channels, books, websites, etc., must be real and highly useful for an Indian student."
    }
  },
  required: [
    "careerDNA",
    "dnaDescription",
    "personalityInsights",
    "careers",
    "salaryProjection",
    "futureDemand",
    "roadmap",
    "actionPlan",
    "resources"
  ]
};

// API Endpoint for roadmap generation
app.post("/api/generate-roadmap", async (req, res) => {
  try {
    const answers = req.body;
    
    if (!answers) {
      return res.status(400).json({ error: "Answers are required to generate a roadmap." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is not configured on the server." });
    }

    const {
      currentClass,
      stream,
      areasOfInterest,
      preferredLifestyle,
      workPreference,
      personalityType,
      riskAppetite,
      englishProficiency,
      favoriteActivity,
      futureGoal
    } = answers;

    const interestList = Array.isArray(areasOfInterest) ? areasOfInterest.join(", ") : areasOfInterest;

    // Build standard descriptive instructions
    const systemInstruction = 
      "You are Career GPS AI, a premium, hyper-intelligent career counselor specializing in guiding Indian students (from school to college). " +
      "Your advice must be highly realistic, modern, and aligned with Indian industry realities (high-growth sectors such as Tech, Fintech, Creative Economy, Startups, UPSC, Global freelancing, Consulting). " +
      "You must provide highly specific and concrete advice. Do not output placeholders or generic responses. " +
      "The salary projections should be written in Indian Rupees (per annum in Lakhs LPA or Crores Cr), e.g., '₹5L - ₹8L per annum'. " +
      "Provide exactly 5 highly accurate, hand-tailored, and promising career recommendations suitable for their profile. " +
      "The roadmap timeline must cover milestones that are immediately practical. " +
      "The resources recommended must be real and highly popular, e.g., specific high-quality books, YouTube channels, software tools, or websites useful in India.";

    const prompt = 
      `Construct a deeply personalized career report for an Indian student with the following profile:
      - Current Education: Class/Stage ${currentClass} (Stream: ${stream})
      - Areas of Interest: ${interestList}
      - Preferred Work-Life Style: ${preferredLifestyle}
      - Work Environment Preference: ${workPreference}
      - Personality Type: ${personalityType}
      - Risk Taking Appetite: ${riskAppetite}
      - English Language Proficiency: ${englishProficiency}
      - Favorite Daily Activity flavor: ${favoriteActivity}
      - Ultimate Future Goal Target: ${futureGoal}
      
      Generate a comprehensive career blueprint matching the required schema exactly. Highlight real-world career paths starting in India, such as Indian IT majors, startup hubs (Bengaluru, Gurgaon), modern creative careers, public sector examinations (if relevant to their parameters), or freelance models.`;

    const modelsToTry = [
      "gemini-2.5-flash",
      "gemini-flash-latest",
      "gemini-3.1-flash-lite",
      "gemini-3.5-flash"
    ];

    let response = null;
    let lastError = null;

    for (const model of modelsToTry) {
      try {
        console.log(`Querying Gemini with student profile using model ${model}...`);
        response = await ai.models.generateContent({
          model: model,
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: reportSchema,
            temperature: 0.7,
          }
        });
        if (response && response.text) {
          console.log(`Successfully generated report using model ${model}`);
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${model} failed:`, err.message || err);
        lastError = err;
      }
    }

    if (!response || !response.text) {
      throw lastError || new Error("All selected Gemini models failed to return content.");
    }

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from Gemini API");
    }

    const parsedReport = JSON.parse(responseText.trim());
    res.json(parsedReport);

  } catch (error: any) {
    console.error("Error generating roadmap:", error);
    res.status(500).json({ 
      error: "Failed to generate roadmap due to an internal AI processing error.", 
      details: error.message 
    });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode: Vite dev server middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: Static file serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Career GPS AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
