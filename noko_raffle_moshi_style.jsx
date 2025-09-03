import React, { useState } from "react";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function RaffleApp() {
  const [names, setNames] = useState([]);
  const [inputName, setInputName] = useState("");
  const [winners, setWinners] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const rewards = [
    "Free Boba Sample",
    "Early Access to Seasonal Drink",
    "Exclusive Merch Sticker",
    "Buy 1 Get 1 Free Coupon",
    "Free Topping Upgrade"
  ];

  const addName = () => {
    if (inputName.trim() !== "") {
      setNames([...names, inputName.trim()]);
      setInputName("");
    }
  };

  const pickWinners = () => {
    if (names.length === 0) return;
    const selected = [...names]
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.min(3, names.length))
      .map((name) => ({
        name,
        reward: rewards[Math.floor(Math.random() * rewards.length)]
      }));
    setWinners(selected);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const refresh = () => {
    setNames([]);
    setWinners([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-[#FAF8F1] font-sans">
      {showConfetti && <Confetti />}

      {/* Header */}
      <header className="w-full bg-[#E6C744] text-white py-4 px-8 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold tracking-wide">Noko: Special Raffle</h1>
        <nav className="space-x-6 hidden sm:block">
          <a href="#" className="font-semibold hover:underline">
            Shop
          </a>
          <a href="#" className="font-semibold hover:underline">
            About
          </a>
          <a href="#" className="font-semibold hover:underline">
            FAQ
          </a>
          <a href="#" className="font-semibold hover:underline">
            Find Us
          </a>
        </nav>
      </header>

      <main className="w-full max-w-3xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card className="p-6 shadow-md border rounded-xl bg-white">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Enter Names</h2>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder="Enter a name"
              className="flex-grow p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <Button
              onClick={addName}
              className="bg-[#E6C744] hover:bg-[#d4b536] text-white font-semibold"
            >
              Add
            </Button>
          </div>

          {names.length > 0 && (
            <ul className="list-disc list-inside text-gray-700 space-y-1 max-h-40 overflow-y-auto">
              {names.map((name, index) => (
                <li key={index}>{name}</li>
              ))}
            </ul>
          )}
        </Card>

        {/* Raffle Section */}
        <Card className="p-6 shadow-md border rounded-xl bg-white">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Raffle</h2>

          <div className="flex gap-3 mb-4">
            <Button
              onClick={pickWinners}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold"
            >
              Pick Winners
            </Button>
            <Button
              onClick={refresh}
              className="bg-gray-400 hover:bg-gray-500 text-white font-semibold"
            >
              Refresh
            </Button>
          </div>

          {winners.length > 0 && (
            <div className="mt-4 space-y-3">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">🎉 Winners</h3>
              {winners.map((winner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.3 }}
                  className="p-3 bg-[#FFF9E6] border rounded-lg shadow-sm"
                >
                  <span className="font-medium text-gray-700">{winner.name}</span> - {winner.reward}
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
