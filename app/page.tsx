"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [marks, setMarks] = useState(65);
  const [income, setIncome] = useState("");
  const [category, setCategory] = useState("General");
  const [gender, setGender] = useState("Male");

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const analyze = async () => {
    setLoading(true);
    setResult(null);

    const res = await fetch("https://scholarship-ai-backend-hi0i.onrender.com/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        marks,
        income: Number(income),
        category,
        gender,
      }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  const barColor = (v: number) =>
    v >= 70 ? "bg-green-500" : v >= 40 ? "bg-yellow-400" : "bg-red-500";

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0b132b] via-[#1c2541] to-[#3a506b] text-white">
      <div
        className={`max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-14 items-center transition-all duration-700 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* LEFT – HERO */}
        <section>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight">
            🎓 Scholarship <br /> Eligibility Predictor
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-xl">
            A premium AI-powered system that predicts scholarship eligibility
            using machine-learned patterns from academic and financial data.
          </p>

          <div className="mt-10 space-y-3 text-gray-200">
            <p>✔ Machine Learning based decision engine</p>
            <p>✔ Real-time probability estimation</p>
            <p>✔ Designed for students & institutions</p>
          </div>

          <p className="mt-12 text-sm text-gray-400">
            B.Tech CSE (1st Year) • AI Project
          </p>
        </section>

        {/* RIGHT – CARD */}
        <section className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:-translate-y-1">

          <h2 className="text-2xl font-semibold mb-8">
            🤖 Run AI Eligibility Analysis
          </h2>

          {/* MARKS */}
          <div className="mb-6">
            <label className="text-sm text-gray-300">
              🎯 Marks (%) — <span className="font-bold">{marks}</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={marks}
              onChange={(e) => setMarks(Number(e.target.value))}
              className="w-full mt-3 accent-blue-500"
            />
          </div>

          {/* INCOME */}
          <div className="mb-6">
            <label className="text-sm text-gray-300">💰 Annual Income</label>
            <input
              type="number"
              className="w-full mt-3 p-3 rounded-xl bg-black/30 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 150000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
            />
          </div>

          {/* CATEGORY */}
          <div className="mb-6">
            <label className="text-sm text-gray-300">🏷 Category</label>
            <select
              className="w-full mt-3 p-3 rounded-xl bg-black/30 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
            </select>
          </div>

          {/* GENDER */}
          <div className="mb-8">
            <label className="text-sm text-gray-300">🚻 Gender</label>
            <select
              className="w-full mt-3 p-3 rounded-xl bg-black/30 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* BUTTON */}
          <button
            onClick={analyze}
            className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 font-semibold text-lg shadow-lg"
          >
            {loading ? "Analyzing with AI..." : "🔍 Run AI Prediction"}
          </button>

          {/* RESULT */}
          {!result && !loading && (
            <p className="mt-6 text-sm text-gray-400">
              Enter your details and run the AI to receive an eligibility
              probability score.
            </p>
          )}

          {result && (
            <div className="mt-8 animate-fadeIn">
              <p className="text-4xl font-bold">
                {result.eligibility_probability}%
              </p>

              <div className="w-full bg-white/20 h-3 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-700 ${barColor(
                    result.eligibility_probability
                  )}`}
                  style={{ width: `${result.eligibility_probability}%` }}
                />
              </div>

              <p
                className={`mt-4 text-lg font-semibold ${
                  result.eligible ? "text-green-400" : "text-red-400"
                }`}
              >
                {result.eligible ? "Eligible 🎉" : "Not Eligible ❌"}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Prediction generated using learned patterns from historical
                scholarship data.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
