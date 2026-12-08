import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { calculateOverallZScore } from './src/utils/zscoreMath';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Pure Statistical Z-Score Calculation Endpoint (No AI / No API Keys)
app.post('/api/calculate-zscore', (req, res) => {
  try {
    const { subjects } = req.body;

    if (!Array.isArray(subjects) || subjects.length === 0) {
      return res.status(400).json({
        error: 'Invalid input. Please provide an array of 3 subjects with name and mark.',
      });
    }

    const mathResult = calculateOverallZScore(subjects);

    return res.json({
      estimatedData: mathResult.estimatedData.map((d) => ({
        subject: d.subject,
        mark: d.mark,
        estimatedMean: d.estimatedMean,
        estimatedSD: d.estimatedSD,
        zScore: d.zScore,
      })),
      finalZScore: mathResult.finalZScore,
      eligibleStreams: mathResult.eligibleStreams,
      advice: mathResult.advice,
      percentile: mathResult.percentile,
      performanceTier: mathResult.performanceTier,
      detailedAnalysis: mathResult.detailedAnalysis,
      source: 'statistical-engine',
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal calculation error';
    console.error('Calculation error:', error);
    return res.status(500).json({ error: message });
  }
});

// Vite middleware in development or static serve in production
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sri Lankan A/L Z-Score Calculator Server running on http://0.0.0.0:${PORT}`);
  });
}

setupVite();
