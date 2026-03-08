"use client";

import { useState } from "react";

const dreamLives: { title: string; description: string; emoji: string }[] = [
  {
    title: "Underwater Architect",
    emoji: "🌊",
    description:
      "You design floating cities beneath the Pacific Ocean for billionaires who got bored of land. Your commute is a personal submarine.",
  },
  {
    title: "Time-Zone DJ",
    emoji: "🎧",
    description:
      "You fly around the world chasing sunset, DJing rooftop parties in a different city every single night. You haven't seen a sunrise in 3 years.",
  },
  {
    title: "Space Hotel Concierge",
    emoji: "🚀",
    description:
      "You run a luxury hotel orbiting Earth. Your guests are celebrities and your biggest complaint is the zero-gravity pool.",
  },
  {
    title: "Professional Dream Taster",
    emoji: "😴",
    description:
      "Companies pay you to sleep and review the dreams their new mattresses produce. You nap 14 hours a day and write poetic reviews.",
  },
  {
    title: "Volcano Sommelier",
    emoji: "🌋",
    description:
      "You travel to active volcanoes to roast high-end coffee beans in lava vents. Your espresso costs $900 a cup and there's a 6-month waitlist.",
  },
  {
    title: "AI Therapist for Robots",
    emoji: "🤖",
    description:
      "Sentient robots come to you with existential crises. Your most difficult patient is a Roomba who believes it was once a Ferrari.",
  },
  {
    title: "Cloud Sculptor",
    emoji: "☁️",
    description:
      "You pilot a weather drone that shapes clouds into art installations above major cities. Your latest piece over Tokyo went viral.",
  },
  {
    title: "Professional Rival",
    emoji: "⚔️",
    description:
      "Billionaires hire you to be their arch-nemesis so their life feels like a movie. You show up at galas, deliver monologues, and vanish in smoke.",
  },
  {
    title: "Retired Pirate Influencer",
    emoji: "🏴‍☠️",
    description:
      "After a legendary career on the seas, you now run a lifestyle brand selling artisan rum, ship-themed furniture, and parrot care guides.",
  },
  {
    title: "Moon Farmer",
    emoji: "🌕",
    description:
      "You grow bioluminescent crops on a lunar greenhouse. Earth restaurants pay insane prices for your glowing moon basil.",
  },
  {
    title: "Extreme Librarian",
    emoji: "📚",
    description:
      "You parachute into disaster zones carrying rare books. You've read every book ever written and can recite them while skydiving.",
  },
  {
    title: "Professional Plot Twist",
    emoji: "🎭",
    description:
      "Movie studios hire you to live inside their films as an unexpected character. You've crashed 47 romcoms and 12 heist movies.",
  },
  {
    title: "Scent Architect",
    emoji: "👃",
    description:
      "You design custom smells for entire neighborhoods. Right now you're making downtown Tokyo smell like fresh rain and old bookstores.",
  },
  {
    title: "Professional Sunset Chaser",
    emoji: "🌅",
    description:
      "National Geographic pays you to photograph every sunset on Earth. You live in a custom van that drives itself to the best horizon each evening.",
  },
  {
    title: "Galactic Food Truck Owner",
    emoji: "🛸",
    description:
      "You run a food truck that teleports between planets. Your signature dish is a taco made from ingredients sourced across 4 galaxies.",
  },
];

export default function Home() {
  const [revealed, setRevealed] = useState(false);
  const [shuffled, setShuffled] = useState(dreamLives);

  function handleDream() {
    const copy = [...dreamLives].sort(() => Math.random() - 0.5);
    setShuffled(copy);
    setRevealed(true);
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16 sm:py-24">
      {/* Header */}
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
          Dream Generator
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Bored with reality? Click the button. Get a new life.
        </p>
      </div>

      {/* Button */}
      <button
        onClick={handleDream}
        className="group relative cursor-pointer rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 px-10 py-5 text-lg sm:text-xl font-bold text-white shadow-2xl shadow-fuchsia-500/25 transition-all duration-300 hover:scale-105 hover:shadow-fuchsia-500/40 active:scale-95"
      >
        <span className="relative z-10">
          {revealed ? "🔄 Dream Me Up Another Life" : "✨ Dream Me Up an Insane Life"}
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-60" />
      </button>

      {/* Cards */}
      {revealed && (
        <div className="mt-16 grid w-full max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shuffled.map((life, i) => (
            <div
              key={life.title}
              className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur transition-all duration-300 hover:border-fuchsia-500/50 hover:bg-zinc-900"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="mb-3 text-4xl">{life.emoji}</div>
              <h2 className="text-xl font-bold text-white">{life.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {life.description}
              </p>
              <div className="mt-4 inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-400">
                Life #{i + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="mt-20 text-center text-sm text-zinc-600">
        No lives were harmed in the making of these dreams.
      </footer>
    </main>
  );
}
