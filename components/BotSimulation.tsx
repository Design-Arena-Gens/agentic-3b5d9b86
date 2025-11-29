"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Bot, Target, Crosshair, Activity } from "lucide-react";

interface BotSimulationProps {
  damageMultiplier: number;
  movementSpeed: "standard" | "fast" | "very-fast";
  aiEnabled: boolean;
}

interface BotState {
  id: number;
  x: number;
  y: number;
  health: number;
  state: "idle" | "moving" | "attacking" | "covering";
  target: { x: number; y: number } | null;
}

interface Enemy {
  id: number;
  x: number;
  y: number;
  health: number;
}

export default function BotSimulation({ damageMultiplier, movementSpeed, aiEnabled }: BotSimulationProps) {
  const [bots, setBots] = useState<BotState[]>([
    { id: 1, x: 100, y: 200, health: 100, state: "idle", target: null },
    { id: 2, x: 150, y: 250, health: 100, state: "idle", target: null },
    { id: 3, x: 200, y: 200, health: 100, state: "idle", target: null },
  ]);
  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, x: 700, y: 200, health: 100 },
    { id: 2, x: 750, y: 250, health: 100 },
  ]);
  const [combatLog, setCombatLog] = useState<string[]>([]);
  const animationRef = useRef<number>();

  const getSpeedMultiplier = () => {
    switch (movementSpeed) {
      case "fast":
        return 1.5;
      case "very-fast":
        return 2;
      default:
        return 1;
    }
  };

  const addLog = (message: string) => {
    setCombatLog((prev) => [...prev.slice(-4), message]);
  };

  const calculateDistance = (x1: number, y1: number, x2: number, y2: number) => {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  };

  const findNearestEnemy = (bot: BotState, enemies: Enemy[]): Enemy | null => {
    let nearest: Enemy | null = null;
    let minDistance = Infinity;

    enemies.forEach((enemy) => {
      const distance = calculateDistance(bot.x, bot.y, enemy.x, enemy.y);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = enemy;
      }
    });

    return nearest;
  };

  useEffect(() => {
    if (!aiEnabled) return;

    const interval = setInterval(() => {
      setBots((prevBots) =>
        prevBots.map((bot) => {
          const nearestEnemy = findNearestEnemy(bot, enemies);
          if (!nearestEnemy) return { ...bot, state: "idle" as const, target: null };

          const distance = calculateDistance(bot.x, bot.y, nearestEnemy.x, nearestEnemy.y);

          // If in range, attack
          if (distance < 250) {
            if (bot.state !== "attacking") {
              addLog(`Bot ${bot.id}: Engaging enemy ${nearestEnemy.id}`);
            }
            return { ...bot, state: "attacking" as const, target: { x: nearestEnemy.x, y: nearestEnemy.y } };
          }

          // Move towards enemy
          const speed = 2 * getSpeedMultiplier();
          const angle = Math.atan2(nearestEnemy.y - bot.y, nearestEnemy.x - bot.x);
          const newX = bot.x + Math.cos(angle) * speed;
          const newY = bot.y + Math.sin(angle) * speed;

          if (bot.state !== "moving") {
            addLog(`Bot ${bot.id}: Moving to engage target`);
          }

          return {
            ...bot,
            x: newX,
            y: newY,
            state: "moving" as const,
            target: { x: nearestEnemy.x, y: nearestEnemy.y },
          };
        })
      );

      // Handle bot attacks
      setBots((prevBots) => {
        const attackingBots = prevBots.filter((bot) => bot.state === "attacking");
        if (attackingBots.length > 0 && Math.random() > 0.7) {
          const bot = attackingBots[Math.floor(Math.random() * attackingBots.length)];
          const damage = Math.floor((20 + Math.random() * 15) * damageMultiplier);

          setEnemies((prevEnemies) =>
            prevEnemies.map((enemy) => {
              const distance = calculateDistance(bot.x, bot.y, enemy.x, enemy.y);
              if (distance < 250) {
                const newHealth = Math.max(0, enemy.health - damage);
                if (newHealth === 0) {
                  addLog(`Bot ${bot.id}: Eliminated enemy ${enemy.id} ✓`);
                } else {
                  addLog(`Bot ${bot.id}: Hit enemy ${enemy.id} for ${damage} damage`);
                }
                return { ...enemy, health: newHealth };
              }
              return enemy;
            })
          );
        }
        return prevBots;
      });

      // Remove dead enemies
      setEnemies((prevEnemies) => prevEnemies.filter((enemy) => enemy.health > 0));
    }, 100);

    return () => clearInterval(interval);
  }, [aiEnabled, damageMultiplier, movementSpeed, enemies]);

  const respawnEnemies = () => {
    setEnemies([
      { id: Date.now() + 1, x: 700, y: 200, health: 100 },
      { id: Date.now() + 2, x: 750, y: 250, health: 100 },
      { id: Date.now() + 3, x: 800, y: 300, health: 100 },
    ]);
    addLog("Enemies respawned!");
  };

  useEffect(() => {
    if (enemies.length === 0) {
      setTimeout(() => {
        respawnEnemies();
      }, 2000);
    }
  }, [enemies]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="mt-12 bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-slate-700"
    >
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <Activity className="w-8 h-8 text-cyan-400" />
        Live Bot Simulation
      </h2>

      {/* Battlefield */}
      <div className="relative w-full h-96 bg-slate-900/80 rounded-xl border border-slate-600 overflow-hidden mb-6">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={`h-${i}`} className="absolute w-full h-px bg-cyan-500" style={{ top: `${i * 5}%` }} />
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={`v-${i}`} className="absolute h-full w-px bg-cyan-500" style={{ left: `${i * 5}%` }} />
          ))}
        </div>

        {/* Bots */}
        {bots.map((bot) => (
          <motion.div
            key={bot.id}
            className="absolute"
            style={{ left: bot.x, top: bot.y }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 0.1 }}
          >
            <div className="relative">
              <Bot
                className={`w-8 h-8 ${
                  bot.state === "attacking"
                    ? "text-red-400"
                    : bot.state === "moving"
                    ? "text-yellow-400"
                    : "text-cyan-400"
                }`}
              />
              {bot.target && bot.state === "attacking" && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-0 left-0"
                >
                  <Crosshair className="w-4 h-4 text-red-500" />
                </motion.div>
              )}
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 text-xs font-bold text-white bg-slate-800 px-1 rounded">
                {bot.id}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Enemies */}
        {enemies.map((enemy) => (
          <motion.div
            key={enemy.id}
            className="absolute"
            style={{ left: enemy.x, top: enemy.y }}
            animate={{ scale: enemy.health > 0 ? 1 : 0 }}
          >
            <div className="relative">
              <Target className="w-8 h-8 text-orange-500" />
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12">
                <div className="bg-slate-700 rounded-full h-1 overflow-hidden">
                  <div
                    className="bg-red-500 h-full transition-all duration-300"
                    style={{ width: `${enemy.health}%` }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 text-xs font-bold text-white bg-slate-800 px-1 rounded">
                E{enemy.id}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats Panel */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-4 border border-cyan-500/30">
          <div className="text-sm text-gray-400 mb-1">Active Bots</div>
          <div className="text-3xl font-bold text-cyan-400">{bots.length}</div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-orange-500/30">
          <div className="text-sm text-gray-400 mb-1">Enemies Remaining</div>
          <div className="text-3xl font-bold text-orange-400">{enemies.length}</div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-4 border border-yellow-500/30">
          <div className="text-sm text-gray-400 mb-1">Current Damage</div>
          <div className="text-3xl font-bold text-yellow-400">{damageMultiplier}x</div>
        </div>
      </div>

      {/* Combat Log */}
      <div className="bg-slate-900/80 rounded-lg p-4 border border-slate-700">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          Combat Log
        </h3>
        <div className="space-y-1 font-mono text-sm max-h-32 overflow-y-auto">
          {combatLog.length === 0 ? (
            <div className="text-gray-500">Waiting for AI activity...</div>
          ) : (
            combatLog.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-gray-300"
              >
                → {log}
              </motion.div>
            ))
          )}
        </div>
      </div>

      <button
        onClick={respawnEnemies}
        className="mt-4 w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
      >
        Respawn Enemies
      </button>
    </motion.div>
  );
}
