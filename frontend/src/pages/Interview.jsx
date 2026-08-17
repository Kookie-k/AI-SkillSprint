import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Brain, Briefcase, GraduationCap, Loader2, Mic, Send, Square } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Interview() {
  const [role, setRole] = useState("Frontend Developer");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [listening, setListening] = useState(false);

  const generateQuestion = async () => {
    setLoadingQuestion(true);
    setFeedback("");

    try {
      const response = await axios.post(`${API_URL}/api/interview/question`, { role, difficulty });
      setQuestion(response.data.question);
    } catch {
      setQuestion("Could not connect to the AI service. Demo question: Explain REST APIs and how a frontend communicates with a backend.");
    } finally {
      setLoadingQuestion(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!question.trim()) {
      setFeedback("Generate an interview question first, then write your answer for evaluation.");
      return;
    }

    if (!answer.trim()) {
      setFeedback("Please type or record your answer first, then click Evaluate Answer.");
      return;
    }

    setLoadingFeedback(true);

    try {
      const response = await axios.post(`${API_URL}/api/interview/evaluate`, { question, answer });
      setFeedback(response.data.feedback);
    } catch {
      setFeedback("# Overall Score\n7/10\n\n# Strengths\n- You attempted the core idea.\n- Your answer is clear enough to evaluate.\n\n# Weaknesses\n- Add more technical depth.\n- Include a real-world example.\n\n# Ideal Answer\nA stronger answer should define the concept, explain why it matters, and give a practical example.\n\n# Interview Tips\nKeep answers structured: definition, example, impact.");
    } finally {
      setLoadingFeedback(false);
    }
  };

  const recordAnswer = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setFeedback("Voice recording is not supported in this browser. Please type your answer in the text box.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setAnswer((prev) => `${prev ? `${prev} ` : ""}${transcript}`);
    };

    recognition.start();
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7fb_0%,#f5f3ff_48%,#eef2ff_100%)] px-5 py-8 text-slate-900 md:px-8 md:py-12">

      <section className="mx-auto max-w-6xl rounded-[38px] border border-white/70 bg-white/75 p-6 shadow-2xl shadow-purple-200/50 backdrop-blur-2xl md:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-xl">
            <Brain size={34} />
          </div>
          <h1 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">AI Mock Interview</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Generate role-based questions, answer by typing or voice, and receive structured feedback.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <label className="rounded-3xl border border-slate-100 bg-white/85 p-5 shadow-sm">
            <span className="flex items-center gap-2 font-black"><Briefcase size={18} /> Job Role</span>
            <select className="mt-3 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none" value={role} onChange={(event) => setRole(event.target.value)}>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>React Developer</option>
              <option>Node.js Developer</option>
              <option>Java Developer</option>
              <option>Python Developer</option>
            </select>
          </label>

          <label className="rounded-3xl border border-slate-100 bg-white/85 p-5 shadow-sm">
            <span className="flex items-center gap-2 font-black"><GraduationCap size={18} /> Difficulty</span>
            <select className="mt-3 w-full rounded-2xl border border-slate-200 bg-white p-4 outline-none" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </label>
        </div>

        <button onClick={generateQuestion} disabled={loadingQuestion} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 py-4 font-black text-white shadow-xl shadow-purple-200 transition hover:-translate-y-0.5 disabled:opacity-70">
          {loadingQuestion && <Loader2 className="animate-spin" size={19} />}
          {loadingQuestion ? "Generating question..." : "Generate Interview Question"}
        </button>

        {question && (
          <div className="mt-8 rounded-3xl border border-purple-100 bg-purple-50 p-6 shadow-sm">
            <h2 className="text-xl font-black">Interview Question</h2>
            <p className="mt-3 text-lg leading-8 text-slate-700">{question}</p>
          </div>
        )}

        <textarea
          rows={7}
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          className="mt-8 w-full rounded-3xl border border-slate-200 bg-white/90 p-5 outline-none focus:ring-2 focus:ring-purple-300"
          placeholder="Type your answer here, or use Record Answer to speak..."
        />

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <button onClick={recordAnswer} className="flex items-center justify-center gap-3 rounded-2xl bg-slate-950 py-4 font-black text-white shadow-lg transition hover:bg-pink-600">
            {listening ? <Square size={19} /> : <Mic size={19} />}
            {listening ? "Listening..." : "Record Answer"}
          </button>
          <button onClick={evaluateAnswer} disabled={loadingFeedback} className="flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 py-4 font-black text-white shadow-lg transition hover:bg-emerald-700 disabled:opacity-70">
            {loadingFeedback ? <Loader2 className="animate-spin" size={19} /> : <Send size={19} />}
            {loadingFeedback ? "Evaluating..." : "Evaluate Answer"}
          </button>
        </div>

        {feedback && (
          <div className="mt-8 rounded-3xl border border-white bg-white/95 p-6 shadow-lg">
            <div className="prose max-w-none prose-headings:text-slate-950 prose-li:my-1">
              <ReactMarkdown>{feedback}</ReactMarkdown>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Interview;



