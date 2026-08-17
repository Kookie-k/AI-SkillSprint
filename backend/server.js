const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pdfParse = require("pdf-parse");

const { connectDB, dbConnected } = require("./config/db");
const User = require("./models/User");
const askGemini = require("./utils/gemini");
const upload = require("./middleware/upload");

const app = express();
const demoUsers = [];
const demoHistory = {
  chats: [],
  resumes: [],
  interviews: [],
  roadmaps: [],
};

app.use(cors());
app.use(express.json({ limit: "1mb" }));

connectDB();

function hashPassword(password) {
  return crypto.createHash("sha256").update(String(password)).digest("hex");
}

function publicUser(user) {
  return {
    id: user._id || user.id || user.email,
    name: user.name,
    email: user.email,
  };
}

function fallbackResumeAnalysis(fileName, resumeText = "") {
  const wordCount = resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0;
  const score = wordCount > 350 ? 82 : wordCount > 180 ? 74 : 63;

  return `
# ATS Score
- Score: ${score}/100
- Short Summary: Your resume was uploaded and processed successfully. The live AI service is temporarily unavailable, so AI SkillSprint is showing a polished backup analysis for demo stability.

# Strengths
- The resume has enough content to start an ATS-style review.
- Projects and technical skills can be used to position you for internships or entry-level roles.
- The application flow is working from upload to analysis display.

# Weaknesses
- Add more measurable achievements wherever possible.
- Keep project descriptions focused on impact, tools used, and outcomes.
- Make sure skills match the role you are applying for.

# Missing Skills
- Git and GitHub workflow
- Deployment experience
- API integration and testing

# Suggestions
- Add 2-3 quantified project bullet points, such as performance improvements or user impact.
- Use keywords from the job description in your skills and project sections.
- Keep the resume clean, one-page if possible, and easy for ATS software to scan.

# Final Verdict
${fileName ? `The file **${fileName}** was received successfully.` : "The resume was received successfully."}
This resume is presentation-ready for an AI analysis demo. For actual applications, improve metrics, role-specific keywords, and project outcomes.
`;
}

function fallbackQuestion(role = "software developer", difficulty = "intermediate") {
  const normalizedRole = role || "software developer";
  const normalizedDifficulty = difficulty || "intermediate";

  const questions = [
    `For a ${normalizedRole} role, explain one project you built and the main technical challenge you solved.`,
    `What is the difference between authentication and authorization in a ${normalizedDifficulty} system?`,
    "Explain REST APIs and how a frontend communicates with a backend.",
    "How would you debug a React page that turns blank after adding a new route?",
    "Explain async/await in JavaScript with a practical example.",
    "What is the MERN stack, and how do the frontend and backend connect?",
    "How would you improve the performance and user experience of a web application?",
  ];

  return questions[Math.floor(Math.random() * questions.length)];
}

function fallbackEvaluation(question = "the interview question", answer = "") {
  const answered = answer.trim().length > 40;

  return `
# Overall Score
${answered ? "7.5/10" : "5.5/10"}

# Strengths
- You attempted to answer the question directly.
- Your response can be improved into a structured interview answer.
- You can make it stronger by adding one real project example.

# Weaknesses
- The answer needs clearer structure: definition, explanation, example, conclusion.
- Add more technical keywords related to the question.
- Avoid very short answers during interviews.

# Ideal Answer
A strong answer should first define the concept, then explain why it matters, and finally connect it to a real project or practical scenario. For example, if the question is about React, mention components, state, props, hooks, and how they help build interactive user interfaces.

# Interview Tips
- Start with a simple definition.
- Give one practical example from your project.
- End by explaining the benefit or impact.
`;
}

function fallbackChat(message = "") {
  const lower = message.toLowerCase();

  if (lower.includes("react")) {
    return "React is a JavaScript library for building user interfaces. For interviews, focus on components, props, state, hooks like useState and useEffect, routing, API calls, and how you used them in your AI SkillSprint project.";
  }

  if (lower.includes("resume")) {
    return "To improve your resume, add clear project titles, the technologies used, measurable outcomes, GitHub links, and role-specific keywords. Keep every bullet focused on what you built, how you built it, and why it mattered.";
  }

  if (lower.includes("interview")) {
    return "For interview preparation, practice explaining your project flow: Login, Dashboard, Resume Analyzer, Interview Prep, and AI Chat. Prepare short answers for React, Express, APIs, Gemini integration, and error handling.";
  }

  return "I can help with resumes, interview preparation, React, Express, APIs, project explanation, and career roadmaps. Ask me a specific question and I will guide you step by step.";
}

function fallbackRoadmap(role = "frontend developer", level = "beginner") {
  return `
# ${role} Roadmap

## Week 1: Foundation
- Revise HTML, CSS, JavaScript, and Git.
- Build one small responsive landing page.
- Practice explaining your project clearly.

## Week 2: React Skills
- Learn components, props, state, events, hooks, and routing.
- Build a dashboard with reusable cards.
- Connect React to an Express API using Axios or fetch.

## Week 3: Backend Skills
- Learn Express routes, middleware, validation, and file uploads.
- Practice API testing with browser or Postman.
- Add clean error handling and fallback responses.

## Week 4: Portfolio Polish
- Add one AI feature, one deployed project, and a clean README.
- Prepare 5 interview answers about your project.
- Focus on confidence, clarity, and demo flow.

## Final Advice
As a ${level} learner, focus on building complete small projects instead of collecting many unfinished tutorials.
`;
}

app.get("/", (req, res) => {
  res.send("AI SkillSprint Backend is Running");
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Frontend and backend connected successfully.",
  });
});

app.get("/api/status", async (req, res) => {
  let models = [];

  try {
    if (process.env.GEMINI_API_KEY) {
      models = await askGemini.listSupportedModels();
    }
  } catch (error) {
    models = [];
  }

  res.json({
    success: true,
    backend: "running",
    mongodb: dbConnected() ? "connected" : "demo-memory-mode",
    geminiKeyLoaded: Boolean(process.env.GEMINI_API_KEY),
    geminiModels: models.slice(0, 5),
  });
});

app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Please fill all signup fields." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const passwordHash = hashPassword(password);

    if (dbConnected()) {
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({ success: false, message: "This email is already registered." });
      }

      const user = await User.create({ name, email: normalizedEmail, passwordHash });
      return res.json({ success: true, user: publicUser(user), mode: "mongodb" });
    }

    const existingDemoUser = demoUsers.find((user) => user.email === normalizedEmail);
    if (!existingDemoUser) {
      demoUsers.push({ id: crypto.randomUUID(), name, email: normalizedEmail, passwordHash });
    }

    res.json({
      success: true,
      user: publicUser(existingDemoUser || demoUsers[demoUsers.length - 1]),
      mode: "demo-memory",
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ success: false, message: "Signup could not be completed right now." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Please enter email and password." });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const passwordHash = hashPassword(password);

    if (dbConnected()) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user || user.passwordHash !== passwordHash) {
        return res.status(401).json({ success: false, message: "Invalid email or password." });
      }

      return res.json({ success: true, user: publicUser(user), mode: "mongodb" });
    }

    let user = demoUsers.find((item) => item.email === normalizedEmail);
    if (!user) {
      user = { id: crypto.randomUUID(), name: "Demo Student", email: normalizedEmail, passwordHash };
      demoUsers.push(user);
    }

    res.json({ success: true, user: publicUser(user), mode: "demo-memory" });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ success: false, message: "Login could not be completed right now." });
  }
});

app.post("/api/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please upload a PDF resume." });
    }

    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text || "";

    if (!resumeText.trim()) {
      return res.json({ success: true, analysis: fallbackResumeAnalysis(req.file.originalname, resumeText) });
    }

    const prompt = `
You are an expert ATS Resume Analyzer.

Analyze the following resume and return your response in clean Markdown.

Use exactly this structure:

# ATS Score
- Score: XX/100
- Short Summary

# Strengths
- Point 1
- Point 2
- Point 3

# Weaknesses
- Point 1
- Point 2
- Point 3

# Missing Skills
- Skill 1
- Skill 2
- Skill 3

# Suggestions
- Suggestion 1
- Suggestion 2
- Suggestion 3

# Final Verdict
Write 2-3 lines describing whether the resume is ready for internships or jobs.

Resume:
${resumeText}
`;

    try {
      const analysis = await askGemini(prompt);
      demoHistory.resumes.push({ fileName: req.file.originalname, createdAt: new Date().toISOString() });
      res.json({ success: true, analysis });
    } catch (error) {
      console.error("Resume AI Error:", error.message);
      res.json({ success: true, analysis: fallbackResumeAnalysis(req.file.originalname, resumeText) });
    }
  } catch (error) {
    console.error("Resume Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message === "Only PDF files are supported." ? error.message : "Could not read this PDF. Please try another resume file.",
    });
  }
});

app.post("/api/interview/question", async (req, res) => {
  const { role, difficulty } = req.body;

  const prompt = `
You are an experienced technical interviewer.
Generate ONE ${difficulty || "intermediate"} interview question for a ${role || "software developer"}.
Return ONLY the interview question.
`;

  try {
    const question = await askGemini(prompt);
    demoHistory.interviews.push({ role, difficulty, question, createdAt: new Date().toISOString() });
    res.json({ success: true, question });
  } catch (error) {
    console.error("Interview Question Error:", error.message);
    res.json({ success: true, question: fallbackQuestion(role, difficulty) });
  }
});

app.post("/api/interview/evaluate", async (req, res) => {
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({ success: false, message: "Question and answer are required." });
  }

  const prompt = `
You are an experienced software engineering interviewer.

Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer in Markdown using this format:

# Overall Score
Give a score out of 10.

# Strengths
3 bullet points.

# Weaknesses
3 bullet points.

# Ideal Answer
Write an excellent answer.

# Interview Tips
Give practical improvement tips.
`;

  try {
    const feedback = await askGemini(prompt);
    res.json({ success: true, feedback });
  } catch (error) {
    console.error("Interview Evaluation Error:", error.message);
    res.json({ success: true, feedback: fallbackEvaluation(question, answer) });
  }
});

app.post("/api/chat", async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: "Please enter a message." });
  }

  const conversation = history
    .slice(-6)
    .map((item) => `${item.sender}: ${item.text}`)
    .join("\n");

  const prompt = `
You are AI SkillSprint, an intelligent career assistant for students.

Help with resume improvement, career guidance, coding doubts, interview preparation, DSA, web development, AI, machine learning, and roadmaps.

Recent conversation:
${conversation}

Student Question:
${message}

Give a helpful, natural answer in Markdown. Keep it clear and presentation-friendly.
`;

  try {
    const reply = await askGemini(prompt);
    demoHistory.chats.push({ message, reply, createdAt: new Date().toISOString() });
    res.json({ success: true, reply });
  } catch (error) {
    console.error("Chat Error:", error.message);
    res.json({ success: true, reply: fallbackChat(message) });
  }
});

app.post("/api/roadmap", async (req, res) => {
  const { role = "Frontend Developer", level = "Beginner" } = req.body;

  const prompt = `
Create a 4-week career preparation roadmap for a ${level} student targeting a ${role} role.
Return clean Markdown with weekly goals, skills, projects, and interview preparation tasks.
`;

  try {
    const roadmap = await askGemini(prompt);
    demoHistory.roadmaps.push({ role, level, createdAt: new Date().toISOString() });
    res.json({ success: true, roadmap });
  } catch (error) {
    console.error("Roadmap Error:", error.message);
    res.json({ success: true, roadmap: fallbackRoadmap(role, level) });
  }
});

app.use((error, req, res, next) => {
  console.error("Unhandled API Error:", error.message);
  res.status(500).json({
    success: false,
    message: error.message || "Something went wrong. Please try again.",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
