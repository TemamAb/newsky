import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Sample trade data (replace with your DB or real data source)
const trades = [
  {
    timestamp: Date.now() - 1000 * 60 * 30,
    botId: 'bot1',
    strategy: 'arbitrage',
    profit: 0.05,
    latency: 120,
    mevAttack: false,
    stealth: true,
  },
  {
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
    botId: 'bot2',
    strategy: 'flashloan',
    profit: 0.1,
    latency: 250,
    mevAttack: true,
    stealth: false,
  },
  {
    timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
    botId: 'bot1',
    strategy: 'arbitrage',
    profit: 0.02,
    latency: 180,
    mevAttack: false,
    stealth: false,
  },
];

// Wallet info example
const walletInfo = {
  walletAddress: '0x123456789abcdef',
  lastTxHash: '0xabcd1234ef567890',
  lastProfit: 0.1,
  walletBalance: 1.2345,
};

// Helper: get timestamp for filters
function getTimeThreshold(timeFilter) {
  const now = Date.now();
  switch (timeFilter) {
    case 'minute': return now - 60 * 1000;
    case 'hour': return now - 60 * 60 * 1000;
    case 'day': return now - 24 * 60 * 60 * 1000;
    case 'week': return now - 7 * 24 * 60 * 60 * 1000;
    case 'month': return now - 30 * 24 * 60 * 60 * 1000;
    case 'year': return now - 365 * 24 * 60 * 60 * 1000;
    default: return 0;
  }
}

app.get('/api/dashboard', (req, res) => {
  try {
    const {
      time = 'day',
      strategy = 'all',
      bot = 'all',
      mev = 'false',
      stealth = 'false',
    } = req.query;

    const timeThreshold = getTimeThreshold(time);

    let filteredTrades = trades.filter(trade => trade.timestamp >= timeThreshold);

    if (strategy !== 'all') filteredTrades = filteredTrades.filter(trade => trade.strategy === strategy);
    if (bot !== 'all') filteredTrades = filteredTrades.filter(trade => trade.botId === bot);
    if (mev === 'true') filteredTrades = filteredTrades.filter(trade => trade.mevAttack);
    if (stealth === 'true') filteredTrades = filteredTrades.filter(trade => trade.stealth);

    const uniqueStrategies = Array.from(new Set(trades.map(t => t.strategy)));
    const uniqueBots = Array.from(new Set(trades.map(t => t.botId)));

    res.json({
      walletAddress: walletInfo.walletAddress,
      lastTxHash: walletInfo.lastTxHash,
      lastProfit: walletInfo.lastProfit,
      walletBalance: walletInfo.walletBalance,
      trades: filteredTrades,
      strategies: uniqueStrategies,
      bots: uniqueBots,
    });
  } catch (error) {
    console.error('Error in /api/dashboard:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Dashboard API server running on port ${PORT}`);
});

