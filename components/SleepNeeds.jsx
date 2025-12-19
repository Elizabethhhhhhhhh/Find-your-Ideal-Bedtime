import { useState } from "react";
import { FaRegSmile, FaChild, FaUser } from "react-icons/fa";

const data = [
  { group: "Newborn", age: "0–3 months", hours: "14–17 hrs", color: "from-blue-500 to-cyan-400" },
  { group: "Infant", age: "4–11 months", hours: "12–15 hrs", color: "from-blue-400 to-blue-600" },
  { group: "Toddler", age: "1–2 years", hours: "11–14 hrs", color: "from-cyan-400 to-blue-500" },
  { group: "Kid", age: "3–10 years", hours: "9–12 hrs", color: "from-purple-500 to-indigo-500" },
  { group: "Teen", age: "11–17 years", hours: "8–10 hrs", color: "from-indigo-500 to-purple-500" },
  { group: "Adult", age: "18–100 years", hours: "7–9 hrs", color: "from-teal-400 to-green-400" },
];

const icons = [<FaChild />, <FaChild />, <FaChild />, <FaUser />, <FaUser />, <FaRegSmile />];

const SleepNeeds = () => {
  const [ageInput, setAgeInput] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    const ageNum = Number(ageInput);
    let found;

    if (!isNaN(ageNum)) {
      if (ageNum <= 0.25) found = data[0];
      else if (ageNum <= 1) found = data[1];
      else if (ageNum <= 2) found = data[2];
      else if (ageNum <= 10) found = data[3];
      else if (ageNum <= 17) found = data[4];
      else if (ageNum <= 100) found = data[5];
      else found = null;
    }

    if (!found) {
      found = data.find((row) =>
        row.age.toLowerCase().includes(ageInput.toLowerCase())
      );
    }

    setResult(found || "No matching age group found.");
  };

  return (
    <section className="min-h-screen relative flex flex-col items-center bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 p-10">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.12) 1px,transparent 1px)] 
                        bg-[length:25px_25px] animate-pulse"></div>
      </div>

      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-5 rounded-2xl shadow-lg w-full max-w-4xl">
        How much sleep do you really need?
      </h2>

      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 max-w-4xl w-full flex flex-col items-center">
        <input
          type="number"
          placeholder="Enter age (years)"
          value={ageInput}
          onChange={(e) => setAgeInput(e.target.value)}
          className="p-4 rounded-xl w-full mb-4 text-lg font-semibold bg-gray-100 text-blue-900 placeholder-blue-700 
                     focus:ring-2 focus:ring-cyan-400 focus:outline-none transition shadow-inner"
        />
        <button
          onClick={handleSearch}
          className="bg-cyan-400 text-white font-bold px-6 py-3 rounded-xl shadow-lg w-full mb-4 hover:bg-cyan-300 
                     transition transform hover:-translate-y-1 hover:shadow-2xl"
        >
          Search
        </button>

        {result && typeof result === "object" && (
          <div
            className={`mt-6 p-6 rounded-2xl shadow-2xl flex items-center gap-4 justify-center w-full max-w-2xl bg-gradient-to-r ${result.color} transition transform hover:scale-105`}
          >
            <span className="text-yellow-300 text-3xl">
              {icons[data.findIndex(d => d.group === result.group)] || <FaRegSmile />}
            </span>
            <p className="text-white text-lg font-semibold text-center">
              {result.group} ({result.age}): Recommended sleep is {result.hours}
            </p>
          </div>
        )}

        {result && typeof result === "string" && (
          <p className="mt-6 text-white text-lg font-semibold">{result}</p>
        )}
      </div>
    </section>
  );
};

export default SleepNeeds;
