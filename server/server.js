import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeResume } from './services/geminiService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Setup multer for temporary file uploads (memory storage is perfect for parsing immediately)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const DATA_DIR = path.join(__dirname, 'data');
const REPORTS_DIR = path.join(DATA_DIR, 'reports');

// Ensure history database directories exist
async function ensureDirs() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.mkdir(REPORTS_DIR, { recursive: true });
    
    // Create history.json if it doesn't exist
    const historyPath = path.join(DATA_DIR, 'history.json');
    try {
      await fs.access(historyPath);
    } catch {
      await fs.writeFile(historyPath, JSON.stringify([]));
    }
  } catch (err) {
    console.error('Error creating data directories:', err);
  }
}
await ensureDirs();

// Endpoint to analyze resume
app.post('/api/analyze', upload.single('resumeFile'), async (req, res) => {
  try {
    let resumeText = req.body.resumeText || '';
    const clientApiKey = req.headers['x-api-key'] || '';

    // If a PDF file was uploaded, parse its text
    if (req.file) {
      if (req.file.mimetype === 'application/pdf') {
        const data = await pdfParse(req.file.buffer);
        resumeText = data.text;
      } else {
        resumeText = req.file.buffer.toString('utf8');
      }
    }

    if (!resumeText.trim()) {
      return res.status(400).json({ error: 'No resume text or file provided.' });
    }

    // Call Gemini API service
    const report = await analyzeResume(resumeText, clientApiKey);

    // Save to local history
    const reportId = Date.now().toString();
    const candidateName = report.extractedInfo?.name || 'Unknown Candidate';
    const topRole = report.finalReport?.topSuitableRole || 'Not Predicted';
    const atsScore = report.atsAnalysis?.atsScore || 0;
    const overallScore = report.finalReport?.overallEmployabilityScore || 0;

    // Save full report file
    await fs.writeFile(
      path.join(REPORTS_DIR, `${reportId}.json`),
      JSON.stringify({ id: reportId, date: new Date().toISOString(), report }, null, 2)
    );

    // Update history summary index
    const historyPath = path.join(DATA_DIR, 'history.json');
    const historyData = JSON.parse(await fs.readFile(historyPath, 'utf8'));
    const summary = {
      id: reportId,
      name: candidateName,
      topRole,
      atsScore,
      overallScore,
      date: new Date().toISOString()
    };
    historyData.unshift(summary); // Prepend so newest is first
    await fs.writeFile(historyPath, JSON.stringify(historyData, null, 2));

    res.json({ id: reportId, report });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message || 'An error occurred during resume analysis.' });
  }
});

// Endpoint to get all history records
app.get('/api/history', async (req, res) => {
  try {
    const historyPath = path.join(DATA_DIR, 'history.json');
    const historyData = JSON.parse(await fs.readFile(historyPath, 'utf8'));
    res.json(historyData);
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: 'Failed to fetch analysis history.' });
  }
});

// Endpoint to get a specific report by ID
app.get('/api/history/:id', async (req, res) => {
  try {
    const reportPath = path.join(REPORTS_DIR, `${req.params.id}.json`);
    const reportContent = JSON.parse(await fs.readFile(reportPath, 'utf8'));
    res.json(reportContent);
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(404).json({ error: 'Report not found.' });
  }
});

// Endpoint to delete a history item
app.delete('/api/history/:id', async (req, res) => {
  try {
    const reportId = req.params.id;
    const historyPath = path.join(DATA_DIR, 'history.json');
    let historyData = JSON.parse(await fs.readFile(historyPath, 'utf8'));
    
    // Filter history
    historyData = historyData.filter(item => item.id !== reportId);
    await fs.writeFile(historyPath, JSON.stringify(historyData, null, 2));

    // Delete full report file
    try {
      await fs.unlink(path.join(REPORTS_DIR, `${reportId}.json`));
    } catch (e) {
      // Ignore if file doesn't exist
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting report:', error);
    res.status(500).json({ error: 'Failed to delete report.' });
  }
});

// Basic check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Express Backend running on http://localhost:${PORT}`);
});
