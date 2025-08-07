import os from 'os';
import dotenv from 'dotenv';
dotenv.config();

interface BotConfig {
  mode: 'auto' | 'manual';
  manualCount: number;
  maxBots: number;
  multiplierPerCPU: number;
  minProfitThreshold: number;
}

const config: BotConfig = {
  mode: (process.env.BOT_MODE as 'auto' | 'manual') || 'auto',
  manualCount: parseInt(process.env.BOT_MANUAL_COUNT || '5', 10),
  maxBots: parseInt(process.env.BOT_MAX_BOTS || '40', 10),
  multiplierPerCPU: parseInt(process.env.BOT_MULTIPLIER_PER_CPU || '2', 10),
  minProfitThreshold: parseFloat(process.env.BOT_MIN_PROFIT_ETH || '0.03'),
};

export function getBotCount(opportunityCount: number): number {
  if (config.mode === 'manual') {
    return Math.min(config.manualCount, config.maxBots);
  }
  const cores = os.cpus().length;
  const suggestedBots = cores * config.multiplierPerCPU;
  return Math.min(suggestedBots, config.maxBots, opportunityCount);
}

export function getMinProfitThreshold(): number {
  return config.minProfitThreshold;
}

