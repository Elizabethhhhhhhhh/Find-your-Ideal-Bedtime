import { FaMoon, FaStar } from "react-icons/fa";

const tips = [
  "Maintain a consistent sleep schedule.",
  "Create a relaxing bedtime routine.",
  "Limit screen time before bed.",
  "Keep your bedroom dark, cool, and quiet.",
  "Avoid caffeine and heavy meals before sleep.",
  "Exercise regularly but not right before bed."
];

const SleepTips = () => {
  return (
    <section className="p-10 flex flex-col items-center min-h-screen relative bg-gradient-to-br from-blue-950 via-blue-900 to-sky-800">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-[radial-gradient(circle,rgba(255,255,255,0.12) 1px,transparent 1px)] 
                        bg-[length:25px_25px] animate-pulse"></div>
      </div>

      <div className="backdrop-blur-xl bg-white/10 p-10 rounded-2xl shadow-2xl border border-white/20 w-full max-w-4xl relative z-10">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 text-white 
                       p-4 rounded-xl shadow-md flex justify-center items-center gap-2">
          Sleep Tips <FaMoon className="text-yellow-300 animate-bounce" />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-2xl hover:shadow-cyan-400 
                         transition cursor-pointer flex items-start gap-3"
            >
              <FaStar className="text-yellow-300 mt-1" />
              <p className="text-white text-lg">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SleepTips;
