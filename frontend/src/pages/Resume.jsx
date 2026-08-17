import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { FileText, Loader2, ShieldCheck, Upload } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Resume() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    setFile(selectedFile || null);
    setMessage("");
  };

  const analyzeResume = async () => {
    if (!file) {
      setMessage("Please select a PDF resume first.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(`${API_URL}/api/analyze`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage(response.data.analysis || "No analysis returned.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "The resume analyzer could not complete the request. Please try another PDF."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7fb_0%,#f5f3ff_48%,#eef2ff_100%)] px-5 py-8 text-slate-900 md:px-8 md:py-12">

      <section className="mx-auto max-w-7xl rounded-[38px] border border-white/70 bg-white/70 p-6 shadow-2xl shadow-purple-200/50 backdrop-blur-2xl md:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-xl">
            <ShieldCheck size={32} />
          </div>
          <h1 className="mt-5 text-4xl font-black tracking-tight md:text-5xl">Resume Analyzer</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Upload a text-based PDF resume and get an ATS-style report with strengths, gaps, missing skills, and actionable improvements.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[32px] border border-purple-100 bg-white/80 p-6 shadow-lg shadow-slate-200/60">
            <div className="rounded-[28px] border-2 border-dashed border-purple-200 bg-gradient-to-br from-white to-purple-50 p-8 text-center transition hover:border-pink-300 hover:shadow-xl">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-lg">
                <FileText className="text-purple-600" size={38} />
              </div>

              <h2 className="mt-6 text-2xl font-black">Upload your resume</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                For best results, upload a resume PDF where the text can be selected or copied.
              </p>

              <label className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 font-bold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-purple-700">
                <Upload size={19} />
                Choose Resume
                <input type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
              </label>

              {file && (
                <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
                  Resume selected
                  <p className="mt-1 font-medium text-slate-600">{file.name}</p>
                </div>
              )}
            </div>

            <button
              onClick={analyzeResume}
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-purple-600 to-indigo-600 py-4 text-lg font-black text-white shadow-xl shadow-purple-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={21} /> : <ShieldCheck size={21} />}
              {loading ? "Analyzing resume..." : "Analyze with AI"}
            </button>
          </div>

          <div className="min-h-[520px] rounded-[32px] border border-white bg-white/90 p-6 shadow-lg shadow-slate-200/70">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">AI report</p>
                <h2 className="mt-1 text-2xl font-black">ATS feedback</h2>
              </div>
              <div className="rounded-2xl bg-purple-50 px-4 py-2 text-sm font-bold text-purple-700">
                Markdown report
              </div>
            </div>

            {message ? (
              <div className="mt-6 max-h-[620px] overflow-y-auto rounded-3xl bg-slate-50 p-6 text-slate-700">
                <div className="prose max-w-none prose-headings:text-slate-950 prose-h1:text-2xl prose-h2:text-xl prose-li:my-1 prose-strong:text-slate-950">
                  <ReactMarkdown>{message}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-slate-50 to-purple-50 p-8 text-center">
                <ShieldCheck className="text-purple-500" size={44} />
                <h3 className="mt-5 text-xl font-black">Your report will appear here</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                  The analysis includes an ATS score, strengths, weaknesses, missing skills, suggestions, and final verdict.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Resume;


