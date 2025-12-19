import { useState } from "react";
import { FaBed } from "react-icons/fa";

const BedtimeCalculator = () => {
  const [wakeTime, setWakeTime] = useState("07:00");
  const [age, setAge] = useState("");
  const [result, setResult] = useState("");
  const [color, setColor] = useState("from-blue-400 to-cyan-400");

  const calculate = () => {
    const [hours, minutes] = wakeTime.split(":").map(Number);
    const totalMinutes = hours * 60 + minutes;

    let sleepHours = 8;
    const ageNum = Number(age);
    if (ageNum >= 3 && ageNum <= 5) sleepHours = 12;
    else if (ageNum >= 6 && ageNum <= 13) sleepHours = 10;
    else if (ageNum >= 14 && ageNum <= 17) sleepHours = 9;

    // Set color based on sleep hours
    if (sleepHours >= 12) setColor("from-blue-400 to-cyan-400");
    else if (sleepHours >= 9) setColor("from-purple-400 to-indigo-500");
    else setColor("from-teal-400 to-green-500");

    const bedtimeMinutes = (totalMinutes - sleepHours * 60 + 1440) % 1440;
    const bedH = Math.floor(bedtimeMinutes / 60);
    const bedM = bedtimeMinutes % 60;
    const period = bedH >= 12 ? "PM" : "AM";
    const displayH = (bedH % 12) || 12;

    setResult(`You should sleep around ${displayH}:${String(bedM).padStart(2, "0")} ${period} for ${sleepHours} hours of rest`);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800 p-10 flex flex-col items-center">
      <div className="bg-white/10 backdrop-blur-lg w-full max-w-2xl p-8 rounded-2xl shadow-xl border border-white/20 flex flex-col items-center">
        <h2 className="text-2xl font-semibold text-center mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 text-white p-4 rounded-xl shadow-md flex items-center justify-center gap-2">
          <FaBed className="text-yellow-300" /> Enter the time you want to wake up:
        </h2>

        <input
          type="time"
          value={wakeTime}
          onChange={(e) => setWakeTime(e.target.value)}
          className="bg-gray-100 text-blue-900 p-4 rounded-xl text-lg font-semibold w-full mb-4 focus:ring-2 focus:ring-cyan-400 transition outline-none"
        />
        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="bg-gray-100 text-blue-900 p-4 rounded-xl text-lg font-semibold w-full mb-4 focus:ring-2 focus:ring-cyan-400 transition outline-none"
        />
        <button
          onClick={calculate}
          className="bg-cyan-400 text-white font-bold px-6 py-3 rounded-xl w-full shadow-md mb-4 hover:bg-cyan-300 transition transform hover:-translate-y-0.5"
        >
          Calculate Bedtime
        </button>

        {result && (
          <div className={`mt-6 p-6 rounded-2xl shadow-lg border border-white/20 text-center text-white font-semibold text-lg bg-gradient-to-r ${color} transition transform hover:scale-105`}>
            {result}
          </div>
        )}
      </div>
    </section>
  );
};

export default BedtimeCalculator;
