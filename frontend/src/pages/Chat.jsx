import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { Bot, Loader2, Send, Sparkles } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hi, I am your AI Career Assistant. Ask me about resumes, interviews, roadmaps, DSA, or web development.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (presetQuestion) => {
    const text = presetQuestion || question;
    if (!text.trim() || loading) return;

    setMessages((prev) => [...prev, { sender: "You", text }]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/chat`, { message: text, history: messages });
      setMessages((prev) => [...prev, { sender: "AI", text: response.data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "AI", text: "I could not connect to the AI service. Please check the backend and try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Improve my resume summary",
    "Give me a React interview roadmap",
    "How do I explain my MERN project?",
    "Create a 7-day DSA practice plan",
  ];

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7fb_0%,#f5f3ff_48%,#eef2ff_100%)] p-5 text-slate-900 md:p-10">
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col rounded-[36px] border border-white/70 bg-white/75 p-5 shadow-2xl shadow-purple-200/50 backdrop-blur-2xl md:p-8">
        <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-lg">
              <Bot size={30} />
            </div>
            <div>
              <h1 className="text-3xl font-black md:text-4xl">AI Career Assistant</h1>
              <p className="mt-1 text-sm text-slate-500">Resume, interview, coding, and career guidance.</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
            <Sparkles size={16} />
            Demo ready
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              onClick={() => sendMessage(item)}
              className="rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-bold text-purple-700 shadow-sm transition hover:bg-purple-50"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 flex-1 overflow-y-auto rounded-[28px] border border-slate-100 bg-slate-50 p-5">
          {messages.map((msg, index) => (
            <div key={index} className={`mb-5 flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[82%] rounded-3xl px-5 py-4 shadow-sm ${msg.sender === "You" ? "bg-purple-600 text-white" : "bg-white text-slate-700"}`}>
                <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] opacity-70">{msg.sender}</p>
                {msg.sender === "AI" ? (
                  <div className="prose max-w-none prose-p:my-2 prose-li:my-1 prose-headings:my-3">
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                ) : (
                  <p>{msg.text}</p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-3xl bg-white px-5 py-4 text-slate-500 shadow-sm">
                <Loader2 className="animate-spin text-purple-600" size={18} />
                AI is thinking...
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex gap-3">
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") sendMessage();
            }}
            placeholder="Ask anything about your career..."
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading}
            className="flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 font-black text-white shadow-lg transition hover:bg-purple-700 disabled:opacity-70"
          >
            <Send size={19} />
            Send
          </button>
        </div>
      </section>
    </main>
  );
}

export default Chat;

