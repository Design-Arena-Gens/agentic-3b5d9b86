"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Settings, Zap, Target, Brain, Shield, Users, ChevronRight } from "lucide-react";
import ModOptionsPanel from "@/components/ModOptionsPanel";
import BotSimulation from "@/components/BotSimulation";

export default function Home() {
  const [showOptions, setShowOptions] = useState(false);
  const [damageMultiplier, setDamageMultiplier] = useState(1);
  const [movementSpeed, setMovementSpeed] = useState<"standard" | "fast" | "very-fast">("standard");
  const [aiEnabled, setAiEnabled] = useState(true);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Bot className="w-12 h-12 text-cyan-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              SmartTeammates
            </h1>
          </div>
          <p className="text-gray-300 text-lg">Advanced AI Bot Configuration System</p>
          <p className="text-gray-400 text-sm mt-2">by Skyline</p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Damage Multiplier"
            description="Customize bot damage output from 1x to 5x"
            color="from-yellow-400 to-orange-500"
          />
          <FeatureCard
            icon={<Target className="w-8 h-8" />}
            title="Movement Speed"
            description="Choose between Standard, Fast, or Very Fast"
            color="from-green-400 to-cyan-500"
          />
          <FeatureCard
            icon={<Brain className="w-8 h-8" />}
            title="Advanced AI Logic"
            description="Intelligent navigation, targeting, and strategy"
            color="from-purple-400 to-pink-500"
          />
        </motion.div>

        {/* AI Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-slate-700"
        >
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <Shield className="w-8 h-8 text-cyan-400" />
            AI Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <AIFeature title="Intelligent Navigation" description="Bots analyze terrain and find optimal paths" />
            <AIFeature title="Target Prioritization" description="Smart enemy selection based on threat level" />
            <AIFeature title="Cover Fire" description="Strategic positioning and suppressive fire" />
            <AIFeature title="Ability Management" description="Intelligent use of special abilities" />
            <AIFeature title="Team Coordination" description="Bots communicate and coordinate attacks" />
            <AIFeature title="Adaptive Tactics" description="AI learns and adapts to combat situations" />
          </div>
        </motion.div>

        {/* Control Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="relative"
        >
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            {showOptions ? "Hide Mod Options" : "Open Mod Options"}
            <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${showOptions ? "rotate-90" : ""}`} />
          </button>

          <AnimatePresence>
            {showOptions && (
              <ModOptionsPanel
                damageMultiplier={damageMultiplier}
                setDamageMultiplier={setDamageMultiplier}
                movementSpeed={movementSpeed}
                setMovementSpeed={setMovementSpeed}
                aiEnabled={aiEnabled}
                setAiEnabled={setAiEnabled}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bot Simulation */}
        <BotSimulation
          damageMultiplier={damageMultiplier}
          movementSpeed={movementSpeed}
          aiEnabled={aiEnabled}
        />
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-slate-800/50 backdrop-blur-lg rounded-xl p-6 border border-slate-700 hover:border-slate-500 transition-all duration-300"
    >
      <div className={`bg-gradient-to-br ${color} p-3 rounded-lg w-fit mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}

function AIFeature({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex gap-3">
      <ChevronRight className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
      <div>
        <h4 className="font-semibold text-lg mb-1">{title}</h4>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </div>
  );
}
