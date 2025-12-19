// App.jsx
import { useState } from "react";
import Header from "./components/Header.jsx";
import BedtimeCalculator from "./components/BedtimeCalculator.jsx";
import SleepNeeds from "./components/SleepNeeds.jsx";
import SleepTips from "./components/SleepTips.jsx";

function App() {
  const [page, setPage] = useState("calculator");

  return (
    <main className="relative min-h-screen flex flex-col items-center
      bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800
      overflow-hidden"
    >
      {/* Background effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.12) 1px,transparent 1px)] 
                        bg-[length:25px_25px] animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center pb-32">
        <Header name="Find Your Ideal Bedtime" />

        {page === "calculator" && <BedtimeCalculator />}
        {page === "sleep" && <SleepNeeds />}
        {page === "tips" && <SleepTips />}
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4 z-10">
        {page === "calculator" && (
          <button
            onClick={() => setPage("sleep")}
            className="bg-yellow-400 text-blue-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition"
          >
            Next →
          </button>
        )}
        {page === "sleep" && (
          <>
            <button
              onClick={() => setPage("calculator")}
              className="bg-cyan-400 text-blue-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-cyan-300 transition"
            >
              ← Back
            </button>
            <button
              onClick={() => setPage("tips")}
              className="bg-purple-400 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-purple-300 transition"
            >
              Next →
            </button>
          </>
        )}
        {page === "tips" && (
          <button
            onClick={() => setPage("sleep")}
            className="bg-purple-400 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-purple-300 transition"
          >
            ← Back
          </button>
        )}
      </div>
    </main>
  );
}

export default App;
