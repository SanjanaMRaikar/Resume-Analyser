import { useState, useEffect } from 'react';
import UploadZone from './components/UploadZone';
import Dashboard from './components/Dashboard';
import { Award, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface HistoryItem {
  id: string;
  name: string;
  topRole: string;
  atsScore: number;
  overallScore: number;
  date: string;
}

const EMPTY_RESUME_REPORT = {
  extractedInfo: {
    name: '',
    education: [{ degree: '', institution: '', year: '', score: '' }],
    technicalSkills: [],
    softSkills: [],
    programmingLanguages: [],
    frameworks: [],
    libraries: [],
    databases: [],
    cloudTechnologies: [],
    devopsTools: [],
    certifications: [],
    projects: [{ title: '', description: '', technologies: [] }],
    experience: [{ role: '', company: '', duration: '', description: '' }]
  },
  skillIntelligence: { frontend: 0, backend: 0, database: 0, devops: 0, cloud: 0, dataScience: 0, mobile: 0 },
  rolePrediction: [],
  atsAnalysis: { atsScore: 0, missingKeywords: [], formattingIssues: [], contentQualityScore: 0, improvementSuggestions: [] },
  interviewReadiness: { technicalReadiness: 0, communicationReadiness: 0, projectReadiness: 0, overallScore: 0, explanation: '' },
  personalizedInterviewPrep: [],
  skillGapAnalysis: [],
  learningRoadmap: {
    plan30Day: { topics: [], resources: [], projects: [], milestones: [] },
    plan60Day: { topics: [], resources: [], projects: [], milestones: [] },
    plan90Day: { topics: [], resources: [], projects: [], milestones: [] }
  },
  careerRecommendations: {
    bestEntryLevelRole: { role: '', reasoning: '' },
    bestLongTermRole: { role: '', reasoning: '' },
    fastestJobOpportunity: { role: '', reasoning: '' },
    highestSalaryPotentialRole: { role: '', reasoning: '' }
  },
  finalReport: {
    overallEmployabilityScore: 0,
    interviewReadinessScore: 0,
    atsScore: 0,
    topSuitableRole: '',
    top3CareerPaths: [],
    missingCriticalSkills: [],
    recommendedNextProject: '',
    recommendedCertifications: [],
    estimatedTimeToJobReady: ''
  }
};

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [reportData, setReportData] = useState<any>(null);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);
  const [initialTab, setInitialTab] = useState('overview');

  // Fetch history list from backend on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/history');
      if (res.ok) {
        const data = await res.json();
        setHistoryList(data);
      }
    } catch (err) {
      console.error('Error connecting to backend history API:', err);
    }
  };

  // Simulate loading stages to align with the 10 steps of analysis
  const startLoadingAnimation = () => {
    const steps = [
      'Reading and parsing resume format...',
      'Extracting name, education, and skills (Step 1/10)...',
      'Assessing skill category intelligence (Step 2/10)...',
      'Predicting top suitable career roles (Step 3/10)...',
      'Auditing ATS keyword matching and format issues (Step 4/10)...',
      'Measuring interview technical and project readiness (Step 5/10)...',
      'Coaching coding, system design, and HR questions (Step 6/10)...',
      'Running comparative Skill Gap analysis (Step 7/10)...',
      'Constructing personalized 90-day learning roadmap (Step 8/10)...',
      'Synthesizing long-term career recommendations (Step 9/10)...',
      'Assembling final executive dashboard scorecard (Step 10/10)...'
    ];
    
    let currentIdx = 0;
    setLoadingStep(steps[0]);
    setIsLoading(true);

    const interval = setInterval(() => {
      currentIdx++;
      if (currentIdx < steps.length) {
        setLoadingStep(steps[currentIdx]);
      } else {
        clearInterval(interval);
      }
    }, 2200);

    return () => clearInterval(interval);
  };

  const handleAnalyze = async (file: File | null, text: string) => {
    const stopLoading = startLoadingAnimation();
    
    try {
      const formData = new FormData();
      if (file) {
        formData.append('resumeFile', file);
      } else {
        formData.append('resumeText', text);
      }

      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to analyze resume.');
      }

      const data = await response.json();
      setReportData(data.report);
      fetchHistory(); // Refresh history listing
    } catch (error: any) {
      alert(error.message || 'An error occurred during analysis.');
      console.error(error);
    } finally {
      setIsLoading(false);
      setLoadingStep('');
      stopLoading();
    }
  };

  const handleSelectHistory = async (id: string) => {
    setIsLoading(true);
    setLoadingStep('Fetching report details...');
    try {
      const res = await fetch(`http://localhost:5000/api/history/${id}`);
      if (!res.ok) throw new Error('Report could not be retrieved.');
      const data = await res.json();
      setReportData(data.report);
    } catch (err: any) {
      alert(err.message || 'Failed to load report.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const handleDeleteHistory = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/history/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchHistory();
        if (reportData && historyList.find(h => h.id === id)) {
          setReportData(null);
        }
      }
    } catch (err) {
      alert('Failed to delete history item.');
    }
  };

  const handleCreateFromScratch = () => {
    setInitialTab('template');
    setReportData(EMPTY_RESUME_REPORT);
  };

  return (
    <div className="app-container">
      
      {/* Side bar decorations */}
      <div className="no-print" style={{
        width: '80px',
        background: 'rgba(255, 255, 255, 0.01)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '2rem',
        gap: '2.5rem',
        flexShrink: 0
      }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)',
          fontWeight: 800,
          color: '#fff',
          fontFamily: 'var(--font-display)',
          fontSize: '1.2rem'
        }}>
          RA
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem', color: 'var(--text-muted)' }}>
          <Award size={22} />
          <ShieldAlert size={22} />
          <CheckCircle2 size={22} />
        </div>
      </div>

      {/* Main Panel */}
      <main className="main-content">
        {reportData ? (
          <Dashboard
            data={reportData}
            onBack={() => { setReportData(null); setInitialTab('overview'); }}
            initialTab={initialTab}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header Branding */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}>
                  <span style={{ background: 'linear-gradient(135deg, var(--accent), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Resume Analyser</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Elite Multi-Stage Career Mapping, ATS Optimization, & System Design Interview Preparation
                </p>
              </div>
            </div>

            {/* Upload Zone */}
            <UploadZone
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              loadingStep={loadingStep}
              historyList={historyList}
              onSelectHistory={handleSelectHistory}
              onDeleteHistory={handleDeleteHistory}
              onCreateScratch={handleCreateFromScratch}
            />
          </div>
        )}
      </main>

    </div>
  );
}
