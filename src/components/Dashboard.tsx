import { useState, useEffect } from 'react';
import { 
  Award, Briefcase, CheckCircle2, FileText, FileCheck,
  Printer, ShieldAlert, TrendingUp, Users, Calendar,
  Code, Database, Cpu, Cloud, Smartphone, LineChart, ChevronDown, ChevronUp
} from 'lucide-react';

interface ReportData {
  extractedInfo: {
    name: string;
    education: Array<{
      degree: string;
      institution: string;
      year: string;
      score: string;
    }>;
    technicalSkills: string[];
    softSkills: string[];
    programmingLanguages: string[];
    frameworks: string[];
    libraries: string[];
    databases: string[];
    cloudTechnologies: string[];
    devopsTools: string[];
    certifications: string[];
    projects: Array<{
      title: string;
      description: string;
      technologies: string[];
    }>;
    experience: Array<{
      role: string;
      company: string;
      duration: string;
      description: string;
    }>;
  };
  skillIntelligence: {
    frontend: number;
    backend: number;
    database: number;
    devops: number;
    cloud: number;
    dataScience: number;
    mobile: number;
  };
  rolePrediction: Array<{
    role: string;
    matchScore: number;
    whyFits: string;
    matchingSkills: string[];
    missingSkills: string[];
    difficultyLevel: string;
  }>;
  atsAnalysis: {
    atsScore: number;
    missingKeywords: string[];
    formattingIssues: string[];
    contentQualityScore: number;
    improvementSuggestions: string[];
  };
  interviewReadiness: {
    technicalReadiness: number;
    communicationReadiness: number;
    projectReadiness: number;
    overallScore: number;
    explanation: string;
  };
  personalizedInterviewPrep: Array<{
    role: string;
    coreTopics: string[];
    interviewQuestions: Array<{
      question: string;
      sampleAnswer: string;
    }>;
    codingProblems: Array<{
      problem: string;
      solution: string;
    }>;
    projectQuestions: string[];
    hrQuestions: string[];
    systemDesignQuestions: string[];
    mockInterviewChecklist: string[];
  }>;
  skillGapAnalysis: Array<{
    skill: string;
    present: boolean;
    required: boolean;
    priority: string;
  }>;
  learningRoadmap: {
    plan30Day: {
      topics: string[];
      resources: string[];
      projects: string[];
      milestones: string[];
    };
    plan60Day: {
      topics: string[];
      resources: string[];
      projects: string[];
      milestones: string[];
    };
    plan90Day: {
      topics: string[];
      resources: string[];
      projects: string[];
      milestones: string[];
    };
  };
  careerRecommendations: {
    bestEntryLevelRole: { role: string; reasoning: string };
    bestLongTermRole: { role: string; reasoning: string };
    fastestJobOpportunity: { role: string; reasoning: string };
    highestSalaryPotentialRole: { role: string; reasoning: string };
  };
  finalReport: {
    overallEmployabilityScore: number;
    interviewReadinessScore: number;
    atsScore: number;
    topSuitableRole: string;
    top3CareerPaths: string[];
    missingCriticalSkills: string[];
    recommendedNextProject: string;
    recommendedCertifications: string[];
    estimatedTimeToJobReady: string;
  };
}

interface DashboardProps {
  data: ReportData;
  onBack: () => void;
  initialTab?: string;
}

export default function Dashboard({ data, onBack, initialTab }: DashboardProps) {
  const [activeTab, setActiveTab] = useState(initialTab || 'overview');
  const [roadmapTab, setRoadmapTab] = useState('30day');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [expandedRolePrep, setExpandedRolePrep] = useState<number>(0);

  const [atsResume, setAtsResume] = useState(() => {
    return {
      name: data.extractedInfo.name || '',
      email: '',
      phone: '',
      linkedin: '',
      github: '',
      summary: `Dynamic Professional with experience in software development. Skilled in ${data.extractedInfo.technicalSkills.slice(0, 4).join(', ') || 'software technologies'}. Seeking to leverage expertise in target domains.`,
      skills: data.extractedInfo.technicalSkills.join(', ') || '',
      education: data.extractedInfo.education.map(e => ({
        degree: e.degree || '',
        institution: e.institution || '',
        year: e.year || '',
        score: e.score || ''
      })),
      experience: data.extractedInfo.experience.map(e => ({
        role: e.role || '',
        company: e.company || '',
        duration: e.duration || '',
        description: e.description || ''
      })),
      projects: data.extractedInfo.projects.map(p => ({
        title: p.title || '',
        technologies: p.technologies.join(', ') || '',
        description: p.description || ''
      }))
    };
  });

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const addExperience = () => {
    setAtsResume({
      ...atsResume,
      experience: [...atsResume.experience, { role: '', company: '', duration: '', description: '' }]
    });
  };

  const removeExperience = (index: number) => {
    const list = atsResume.experience.filter((_, idx) => idx !== index);
    setAtsResume({ ...atsResume, experience: list });
  };

  const addProject = () => {
    setAtsResume({
      ...atsResume,
      projects: [...atsResume.projects, { title: '', technologies: '', description: '' }]
    });
  };

  const removeProject = (index: number) => {
    const list = atsResume.projects.filter((_, idx) => idx !== index);
    setAtsResume({ ...atsResume, projects: list });
  };

  const addEducation = () => {
    setAtsResume({
      ...atsResume,
      education: [...atsResume.education, { degree: '', institution: '', year: '', score: '' }]
    });
  };

  const removeEducation = (index: number) => {
    const list = atsResume.education.filter((_, idx) => idx !== index);
    setAtsResume({ ...atsResume, education: list });
  };

  const toggleQuestion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handlePrint = () => {
    window.print();
  };

  // Helper component to render circular progress score
  const CircularScore = ({ score, size = 120, strokeWidth = 10, label, color = 'var(--primary)' }: { score: number, size?: number, strokeWidth?: number, label: string, color?: string }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ position: 'relative', width: size, height: size }}>
          <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="rgba(0,0,0,0.05)"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
            />
          </svg>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: size,
            height: size,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: `${size * 0.22}px`,
            fontWeight: 800,
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)'
          }}>
            {score}%
          </div>
        </div>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {label}
        </span>
      </div>
    );
  };

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: TrendingUp },
    { id: 'profile', label: 'Resume Parser', icon: FileText },
    { id: 'skills', label: 'Skill Matrix', icon: Award },
    { id: 'roles', label: 'AI Role Matcher', icon: Briefcase },
    { id: 'ats', label: 'ATS Auditor', icon: ShieldAlert },
    { id: 'roadmap', label: 'Roadmap', icon: Calendar },
    { id: 'interview', label: 'Interview Coach', icon: Users },
    { id: 'template', label: 'ATS Template', icon: FileCheck },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Header Actions */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <button onClick={onBack} style={{ color: 'var(--text-secondary)', background: 'transparent', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontWeight: 500, fontSize: '0.9rem' }}>
            &larr; Analyze Another Resume
          </button>
          <h1 style={{ fontSize: '2.25rem', color: 'var(--text-primary)', marginTop: '0.5rem', fontFamily: 'var(--font-display)' }}>
            Career Analytics Report
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Candidate: <strong style={{ color: 'var(--text-primary)' }}>{data.extractedInfo.name}</strong> • Target Role: <strong style={{ color: 'var(--primary)' }}>{data.finalReport.topSuitableRole}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handlePrint} className="btn btn-secondary" style={{ display: 'inline-flex', gap: '0.5rem' }}>
            <Printer size={16} /> Export Report PDF
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="no-print" style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.25rem',
                border: 'none',
                background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-secondary)',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                whiteSpace: 'nowrap',
                transition: 'var(--transition)',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary)' : '2px solid transparent'
              }}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Main Assessment Scores Grid */}
          <div className="glass-card" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', padding: '2.5rem' }}>
            <CircularScore score={data.finalReport.overallEmployabilityScore} label="Employability" color="var(--primary)" size={140} />
            <CircularScore score={data.finalReport.atsScore} label="ATS Compatibility" color="var(--accent)" size={140} />
            <CircularScore score={data.finalReport.interviewReadinessScore} label="Interview Ready" color="var(--secondary)" size={140} />
          </div>

          <div className="grid-2">
            {/* Quick Profile Overview */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                Executive Career Profile
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed rgba(255,255,255,0.03)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Predicted Top Role</span>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{data.finalReport.topSuitableRole}</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px dashed rgba(255,255,255,0.03)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Ready Timeline</span>
                  <span style={{ fontWeight: 600, color: 'var(--success)' }}>{data.finalReport.estimatedTimeToJobReady}</span>
                </div>

                <div>
                  <span style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Alternate Career Paths</span>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {data.finalReport.top3CareerPaths.map((path, idx) => (
                      <span key={idx} style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', fontSize: '0.8rem', border: '1px solid var(--border-color)' }}>
                        {path}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span style={{ display: 'block', color: 'var(--text-danger)', marginBottom: '0.5rem', fontWeight: 600 }}>Critical Missing Gaps</span>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {data.finalReport.missingCriticalSkills.map((skill, idx) => (
                      <span key={idx} style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', fontSize: '0.8rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Recommendations */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                Priority Action Plan
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ background: 'var(--primary-glow)', padding: '0.5rem', borderRadius: '8px', height: 'fit-content' }}>
                    <Code size={20} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Recommended Next Project</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{data.finalReport.recommendedNextProject}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ background: 'var(--secondary-glow)', padding: '0.5rem', borderRadius: '8px', height: 'fit-content' }}>
                    <Award size={20} style={{ color: 'var(--secondary)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Target Certifications</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {data.finalReport.recommendedCertifications.join(', ') || 'No specific certifications recommended.'}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ background: 'var(--accent-glow)', padding: '0.5rem', borderRadius: '8px', height: 'fit-content' }}>
                    <TrendingUp size={20} style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Long-Term Growth Target</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {data.careerRecommendations.bestLongTermRole.role}: {data.careerRecommendations.bestLongTermRole.reasoning}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: PROFILE EXTRACTOR */}
      {activeTab === 'profile' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Header Info */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Resume Extraction Model</h3>
            <div className="grid-2">
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Candidate Name</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>{data.extractedInfo.name}</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Education Profile</p>
                {data.extractedInfo.education.map((edu, idx) => (
                  <div key={idx} style={{ marginTop: '0.25rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{edu.degree}</span> • {edu.institution} ({edu.year})
                    {edu.score !== 'N/A' && <span style={{ color: 'var(--primary)', marginLeft: '0.5rem' }}>({edu.score})</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Categorized Skills */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Extracted Skills Profile
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { label: 'Programming Languages', list: data.extractedInfo.programmingLanguages },
                { label: 'Frameworks', list: data.extractedInfo.frameworks },
                { label: 'Libraries', list: data.extractedInfo.libraries },
                { label: 'Databases', list: data.extractedInfo.databases },
                { label: 'Cloud Technologies', list: data.extractedInfo.cloudTechnologies },
                { label: 'DevOps Tools', list: data.extractedInfo.devopsTools },
                { label: 'Certifications', list: data.extractedInfo.certifications },
                { label: 'Soft Skills', list: data.extractedInfo.softSkills }
              ].map((skillCat, idx) => {
                if (!skillCat.list || skillCat.list.length === 0) return null;
                return (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.02)', paddingBottom: '0.75rem' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.9rem' }}>{skillCat.label}</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {skillCat.list.map((skill, sIdx) => (
                        <span key={sIdx} style={{ padding: '0.2rem 0.6rem', borderRadius: '4px', background: 'rgba(99, 102, 241, 0.06)', border: '1px solid rgba(99, 102, 241, 0.15)', fontSize: '0.8rem', color: '#e0e7ff' }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid-2">
            {/* Experience timeline */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Professional Experience
              </h3>
              
              {data.extractedInfo.experience.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No professional experience extracted.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {data.extractedInfo.experience.map((exp, idx) => (
                    <div key={idx} style={{ borderLeft: '2px solid var(--primary)', paddingLeft: '1rem', position: 'relative' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', position: 'absolute', left: '-5px', top: '6px' }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                        <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{exp.role}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exp.duration}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 500, marginBottom: '0.5rem' }}>{exp.company}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Projects Section */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Extracted Projects
              </h3>
              
              {data.extractedInfo.projects.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No projects extracted.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {data.extractedInfo.projects.map((proj, idx) => (
                    <div key={idx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                      <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{proj.title}</h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>{proj.description}</p>
                      <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                        {proj.technologies.map((tech, tIdx) => (
                          <span key={tIdx} style={{ padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: SKILL MATRIX */}
      {activeTab === 'skills' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Skill intelligence scores */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Skill Category Intelligence Analysis
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { name: 'Frontend Engineering', score: data.skillIntelligence.frontend, icon: Code, color: 'var(--primary)', eg: 'HTML, CSS, JS, React, Angular, Vue' },
                { name: 'Backend Engineering', score: data.skillIntelligence.backend, icon: Cpu, color: 'var(--secondary)', eg: 'Node.js, Express, Spring Boot, Django' },
                { name: 'Database Management', score: data.skillIntelligence.database, icon: Database, color: 'var(--accent)', eg: 'MongoDB, MySQL, PostgreSQL, Redis' },
                { name: 'DevOps & Integration', score: data.skillIntelligence.devops, icon: ShieldAlert, color: 'var(--warning)', eg: 'Docker, Kubernetes, Jenkins, Actions' },
                { name: 'Cloud Architecture', score: data.skillIntelligence.cloud, icon: Cloud, color: 'var(--primary)', eg: 'AWS, Azure, GCP, Cloudflare' },
                { name: 'Data Science & Machine Learning', score: data.skillIntelligence.dataScience, icon: LineChart, color: 'var(--success)', eg: 'Python, Pandas, NumPy, Scikit-Learn' },
                { name: 'Mobile Development', score: data.skillIntelligence.mobile, icon: Smartphone, color: '#f43f5e', eg: 'Flutter, React Native, iOS, Android' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{ display: 'grid', gridTemplateColumns: '200px 1fr 60px', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ background: `${item.color}15`, padding: '0.4rem', borderRadius: '6px' }}>
                        <Icon size={18} style={{ color: item.color }} />
                      </div>
                      <div>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', display: 'block' }}>{item.name}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.eg}</span>
                      </div>
                    </div>
                    
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ width: `${item.score}%`, height: '100%', background: `linear-gradient(90deg, ${item.color}, var(--secondary))`, borderRadius: '10px', transition: 'width 0.8s ease-in-out' }} />
                    </div>

                    <span style={{ fontWeight: 700, textAlign: 'right', fontSize: '1rem', color: 'var(--text-primary)' }}>{item.score}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skill Gap Matrix Table */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>Detailed Skill Gap Analysis</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Comparison of current resume skills against general industry profiles for target domains.
            </p>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Skill</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Present In Resume</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Required by Target Roles</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Learning Priority</th>
                </tr>
              </thead>
              <tbody>
                {data.skillGapAnalysis.map((item, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.skill}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      {item.present ? (
                        <span style={{ color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem' }}>
                          <CheckCircle2 size={14} /> Yes
                        </span>
                      ) : (
                        <span style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>No</span>
                      )}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      {item.required ? (
                        <span style={{ color: 'var(--text-primary)', fontSize: '0.85rem' }}>Yes</span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No</span>
                      )}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span style={{
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: item.priority === 'High' ? 'rgba(239, 68, 68, 0.15)' : item.priority === 'Medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                        color: item.priority === 'High' ? '#fca5a5' : item.priority === 'Medium' ? '#fcd34d' : '#a7f3d0'
                      }}>
                        {item.priority}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: ROLE PREDICTION */}
      {activeTab === 'roles' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>AI Predicted Target Roles</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Below are the top 10 recommended roles ranked by match score, reflecting fit metrics and alignment.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.rolePrediction.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '2rem', padding: '1.5rem', alignItems: 'center' }}>
                {/* Score */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <CircularScore
                    score={item.matchScore}
                    size={80}
                    strokeWidth={6}
                    label=""
                    color={item.matchScore >= 80 ? 'var(--success)' : item.matchScore >= 60 ? 'var(--warning)' : 'var(--danger)'}
                  />
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{item.role}</h4>
                    <span style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--text-secondary)'
                    }}>
                      Difficulty: {item.difficultyLevel}
                    </span>
                  </div>
                  
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.whyFits}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Matching Skills</span>
                      <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                        {item.matchingSkills.map((s, sIdx) => (
                          <span key={sIdx} style={{ fontSize: '0.75rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.08)', color: '#a7f3d0' }}>{s}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Missing Target Skills</span>
                      <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                        {item.missingSkills.map((s, sIdx) => (
                          <span key={sIdx} style={{ fontSize: '0.75rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(239, 68, 68, 0.08)', color: '#fca5a5' }}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: ATS REPORT */}
      {activeTab === 'ats' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="grid-2">
            {/* ATS Score Card */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '2.5rem' }}>
              <CircularScore score={data.atsAnalysis.atsScore} label="ATS System Score" color="var(--accent)" size={160} strokeWidth={12} />
              <div style={{ textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Content Quality Audit</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>{data.atsAnalysis.contentQualityScore} / 100</p>
              </div>
            </div>

            {/* ATS Summary Warnings */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Structure & Formatting Issues
              </h3>
              {data.atsAnalysis.formattingIssues.length === 0 ? (
                <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--success)', fontSize: '0.9rem' }}>
                  <CheckCircle2 size={18} />
                  <span>No severe formatting or structure errors found!</span>
                </div>
              ) : (
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {data.atsAnalysis.formattingIssues.map((issue, idx) => (
                    <li key={idx} style={{ marginBottom: '0.25rem' }}>{issue}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="grid-2">
            {/* Missing Keywords */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Optimized Keywords Missing
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                Add these keywords to your resume content to improve search visibility inside Applicant Tracking Systems.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {data.atsAnalysis.missingKeywords.map((kw, idx) => (
                  <span key={idx} style={{ padding: '0.25rem 0.75rem', borderRadius: '6px', background: 'rgba(6, 182, 212, 0.08)', color: '#c5f2f7', border: '1px solid rgba(6, 182, 212, 0.15)', fontSize: '0.85rem' }}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Improvement Suggestions */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                Resume Improvement Action Items
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {data.atsAnalysis.improvementSuggestions.map((sug, idx) => (
                  <li key={idx} style={{ marginBottom: '0.25rem' }}>{sug}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: LEARNING ROADMAP */}
      {activeTab === 'roadmap' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>90-Day Learning Roadmap</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Personalized study modules formulated to bridge critical skill gaps and prepare you for {data.finalReport.topSuitableRole}.
              </p>
            </div>
            
            {/* Timeline selector tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
              {[
                { id: '30day', label: 'Day 1 - 30' },
                { id: '60day', label: 'Day 31 - 60' },
                { id: '90day', label: 'Day 61 - 90' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRoadmapTab(tab.id)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: 'none',
                    background: roadmapTab === tab.id ? 'var(--primary)' : 'transparent',
                    color: roadmapTab === tab.id ? '#fff' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'var(--transition)'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Roadmap view */}
          {(() => {
            const currentPlan = 
              roadmapTab === '30day' ? data.learningRoadmap.plan30Day :
              roadmapTab === '60day' ? data.learningRoadmap.plan60Day :
              data.learningRoadmap.plan90Day;

            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="grid-2">
                  
                  {/* Topics to Learn */}
                  <div className="glass-card">
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Key Learning Modules
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {currentPlan.topics.map((topic, idx) => (
                        <li key={idx} style={{ marginBottom: '0.25rem' }}>{topic}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Recommended Resources */}
                  <div className="glass-card">
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Curated Study Resources
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {currentPlan.resources.map((res, idx) => (
                        <li key={idx} style={{ marginBottom: '0.25rem' }}>{res}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid-2">
                  {/* Milestone projects */}
                  <div className="glass-card">
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Practical Projects to Build
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {currentPlan.projects.map((proj, idx) => (
                        <li key={idx} style={{ marginBottom: '0.25rem' }}>{proj}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Period milestones */}
                  <div className="glass-card" style={{ borderLeft: '3px solid var(--success)' }}>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Target Period Milestones
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyleType: 'none', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {currentPlan.milestones.map((ms, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <CheckCircle2 size={16} style={{ color: 'var(--success)', marginTop: '0.15rem', flexShrink: 0 }} />
                          <span>{ms}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB CONTENT: INTERVIEW COACH */}
      {activeTab === 'interview' && (
        <div className="tab-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Main Readiness Scores */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Interview Readiness Summary
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', alignItems: 'center' }}>
              {/* Readiness Scores list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { name: 'Technical Readiness', score: data.interviewReadiness.technicalReadiness, color: 'var(--primary)' },
                  { name: 'Communication Readiness', score: data.interviewReadiness.communicationReadiness, color: 'var(--accent)' },
                  { name: 'Project Readiness', score: data.interviewReadiness.projectReadiness, color: 'var(--secondary)' }
                ].map((item, idx) => (
                  <div key={idx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem', fontWeight: 600 }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                      <span style={{ color: 'var(--text-primary)' }}>{item.score}%</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                      <div style={{ width: `${item.score}%`, height: '100%', background: item.color, borderRadius: '10px' }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Text explanation */}
              <div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {data.interviewReadiness.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* Role Preparation Guide tabs */}
          <div>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              {data.personalizedInterviewPrep.map((prep, idx) => (
                <button
                  key={idx}
                  onClick={() => { setExpandedRolePrep(idx); setExpandedIndex(null); }}
                  style={{
                    padding: '0.5rem 1.25rem',
                    border: 'none',
                    background: expandedRolePrep === idx ? 'rgba(168, 85, 247, 0.12)' : 'transparent',
                    color: expandedRolePrep === idx ? 'var(--secondary)' : 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'var(--transition)',
                    borderBottom: expandedRolePrep === idx ? '2px solid var(--secondary)' : '2px solid transparent'
                  }}
                >
                  Prep Guide: {prep.role}
                </button>
              ))}
            </div>

            {/* Selected Role Prep Detail */}
            {(() => {
              const activePrep = data.personalizedInterviewPrep[expandedRolePrep];
              if (!activePrep) return null;
              
              return (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  
                  {/* Topic Overview and Mock Checklist */}
                  <div className="grid-2">
                    {/* Core study topics */}
                    <div className="glass-card">
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Core Study Topics
                      </h4>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {activePrep.coreTopics.map((topic, tIdx) => (
                          <span key={tIdx} style={{ padding: '0.25rem 0.75rem', borderRadius: '4px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Mock Checklist */}
                    <div className="glass-card">
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Mock Interview Checklist
                      </h4>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', listStyleType: 'none', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {activePrep.mockInterviewChecklist.map((item, cIdx) => (
                          <li key={cIdx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <input type="checkbox" defaultChecked={cIdx < 2} style={{ accentColor: 'var(--secondary)', cursor: 'pointer' }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Interview Q&A List */}
                  <div className="glass-card">
                    <h4 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                      Behavioral, Technical, & Project Q&A
                    </h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {activePrep.interviewQuestions.map((qItem, qIdx) => {
                        const isOpen = expandedIndex === qIdx;
                        return (
                          <div
                            key={qIdx}
                            style={{
                              borderRadius: '8px',
                              border: '1px solid var(--border-color)',
                              background: isOpen ? 'rgba(255,255,255,0.02)' : 'transparent',
                              overflow: 'hidden',
                              transition: 'var(--transition)'
                            }}
                          >
                            <button
                              onClick={() => toggleQuestion(qIdx)}
                              style={{
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '1rem',
                                border: 'none',
                                background: 'transparent',
                                color: 'var(--text-primary)',
                                fontWeight: 500,
                                textAlign: 'left',
                                cursor: 'pointer'
                              }}
                            >
                              <span style={{ fontSize: '0.95rem' }}>{qItem.question}</span>
                              {isOpen ? <ChevronUp size={18} style={{ color: 'var(--secondary)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />}
                            </button>
                            
                            {isOpen && (
                              <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.9rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.1)' }}>
                                <strong style={{ color: 'var(--secondary)', display: 'block', marginBottom: '0.5rem' }}>Coaching Answer Guidance:</strong>
                                <p style={{ lineHeight: '1.6', whiteSpace: 'pre-line' }}>{qItem.sampleAnswer}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Coding and Systems Grid */}
                  <div className="grid-2">
                    {/* Coding Problem solver */}
                    <div className="glass-card">
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Coding Challenges
                      </h4>
                      {activePrep.codingProblems.map((prob, pIdx) => (
                        <div key={pIdx} style={{ marginBottom: '1rem' }}>
                          <h5 style={{ color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '0.25rem' }}>{prob.problem}</h5>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'rgba(0,0,0,0.15)', padding: '0.75rem', borderRadius: '6px', fontFamily: 'monospace' }}>
                            {prob.solution}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Specialized Systems/HR questions */}
                    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>System Design Questions</h4>
                        <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {activePrep.systemDesignQuestions.map((sq, sIdx) => (
                            <li key={sIdx} style={{ marginBottom: '0.25rem' }}>{sq}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Project-Specific Questions</h4>
                        <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {activePrep.projectQuestions.map((pq, pIdx) => (
                            <li key={pIdx} style={{ marginBottom: '0.25rem' }}>{pq}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>HR/Behavioral Questions</h4>
                        <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {activePrep.hrQuestions.map((hq, hIdx) => (
                            <li key={hIdx} style={{ marginBottom: '0.25rem' }}>{hq}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TAB CONTENT: ATS RESUME TEMPLATE */}
      {activeTab === 'template' && (
        <div className="tab-content animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '2rem' }}>
          
          {/* Left Column - Editor */}
          <div className="glass-card no-print" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxHeight: '80vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#fff', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              ATS Resume Editor
            </h3>
            
            {/* Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>1. Contact Info</h4>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Full Name</label>
                <input type="text" className="input-field" value={atsResume.name} onChange={e => setAtsResume({ ...atsResume, name: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Email</label>
                  <input type="email" className="input-field" placeholder="email@domain.com" value={atsResume.email} onChange={e => setAtsResume({ ...atsResume, email: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Phone</label>
                  <input type="text" className="input-field" placeholder="+1 (123) 456-7890" value={atsResume.phone} onChange={e => setAtsResume({ ...atsResume, phone: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>LinkedIn URL</label>
                  <input type="text" className="input-field" placeholder="linkedin.com/in/username" value={atsResume.linkedin} onChange={e => setAtsResume({ ...atsResume, linkedin: e.target.value })} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>GitHub URL</label>
                  <input type="text" className="input-field" placeholder="github.com/username" value={atsResume.github} onChange={e => setAtsResume({ ...atsResume, github: e.target.value })} />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>2. Professional Summary</h4>
              <textarea 
                className="input-field" 
                style={{ minHeight: '100px', resize: 'vertical', lineHeight: '1.5' }}
                value={atsResume.summary} 
                onChange={e => setAtsResume({ ...atsResume, summary: e.target.value })} 
              />
            </div>

            {/* Skills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>3. Technical Skills</h4>
              <textarea 
                className="input-field" 
                style={{ minHeight: '80px', resize: 'vertical', lineHeight: '1.5' }}
                value={atsResume.skills} 
                onChange={e => setAtsResume({ ...atsResume, skills: e.target.value })} 
              />
            </div>

            {/* Experience */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>4. Experience</h4>
                <button type="button" onClick={addExperience} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}>+ Add Experience</button>
              </div>
              {atsResume.experience.map((exp, idx) => (
                <div key={idx} style={{ padding: '1.25rem 1rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                  <button type="button" onClick={() => removeExperience(idx)} style={{ position: 'absolute', top: '0.4rem', right: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }} onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Remove</button>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Role/Title</label>
                      <input type="text" className="input-field" placeholder="Job Title" value={exp.role} onChange={e => {
                        const list = [...atsResume.experience];
                        list[idx].role = e.target.value;
                        setAtsResume({ ...atsResume, experience: list });
                      }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Company</label>
                      <input type="text" className="input-field" placeholder="Company" value={exp.company} onChange={e => {
                        const list = [...atsResume.experience];
                        list[idx].company = e.target.value;
                        setAtsResume({ ...atsResume, experience: list });
                      }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Dates/Duration</label>
                    <input type="text" className="input-field" placeholder="e.g., June 2023 - Present" value={exp.duration} onChange={e => {
                      const list = [...atsResume.experience];
                      list[idx].duration = e.target.value;
                      setAtsResume({ ...atsResume, experience: list });
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Bullet Points (One per line)</label>
                    <textarea className="input-field" placeholder="Descriptions..." value={exp.description} onChange={e => {
                      const list = [...atsResume.experience];
                      list[idx].description = e.target.value;
                      setAtsResume({ ...atsResume, experience: list });
                    }} style={{ minHeight: '80px', lineHeight: '1.5' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>5. Projects</h4>
                <button type="button" onClick={addProject} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}>+ Add Project</button>
              </div>
              {atsResume.projects.map((proj, idx) => (
                <div key={idx} style={{ padding: '1.25rem 1rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                  <button type="button" onClick={() => removeProject(idx)} style={{ position: 'absolute', top: '0.4rem', right: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }} onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Remove</button>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Project Title</label>
                    <input type="text" className="input-field" placeholder="Project Title" value={proj.title} onChange={e => {
                      const list = [...atsResume.projects];
                      list[idx].title = e.target.value;
                      setAtsResume({ ...atsResume, projects: list });
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Technologies Used</label>
                    <input type="text" className="input-field" placeholder="e.g., React, Node.js, AWS" value={proj.technologies} onChange={e => {
                      const list = [...atsResume.projects];
                      list[idx].technologies = e.target.value;
                      setAtsResume({ ...atsResume, projects: list });
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Bullet Points (One per line)</label>
                    <textarea className="input-field" placeholder="Descriptions..." value={proj.description} onChange={e => {
                      const list = [...atsResume.projects];
                      list[idx].description = e.target.value;
                      setAtsResume({ ...atsResume, projects: list });
                    }} style={{ minHeight: '80px', lineHeight: '1.5' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--primary)', fontWeight: 600 }}>6. Education</h4>
                <button type="button" onClick={addEducation} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '6px' }}>+ Add Education</button>
              </div>
              {atsResume.education.map((edu, idx) => (
                <div key={idx} style={{ padding: '1.25rem 1rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                  <button type="button" onClick={() => removeEducation(idx)} style={{ position: 'absolute', top: '0.4rem', right: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }} onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>Remove</button>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Degree & Branch</label>
                    <input type="text" className="input-field" placeholder="e.g., B.Tech in Computer Science" value={edu.degree} onChange={e => {
                      const list = [...atsResume.education];
                      list[idx].degree = e.target.value;
                      setAtsResume({ ...atsResume, education: list });
                    }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Institution</label>
                    <input type="text" className="input-field" placeholder="Institution" value={edu.institution} onChange={e => {
                      const list = [...atsResume.education];
                      list[idx].institution = e.target.value;
                      setAtsResume({ ...atsResume, education: list });
                    }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Graduation Year</label>
                      <input type="text" className="input-field" placeholder="e.g., 2024" value={edu.year} onChange={e => {
                        const list = [...atsResume.education];
                        list[idx].year = e.target.value;
                        setAtsResume({ ...atsResume, education: list });
                      }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>CGPA/Score</label>
                      <input type="text" className="input-field" placeholder="e.g., 8.5/10" value={edu.score} onChange={e => {
                        const list = [...atsResume.education];
                        list[idx].score = e.target.value;
                        setAtsResume({ ...atsResume, education: list });
                      }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column - Sheet Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Live Document Preview (A4/Letter Standard)
              </span>
              <button 
                onClick={() => {
                  document.body.classList.add('printing-ats-resume');
                  window.print();
                  document.body.classList.remove('printing-ats-resume');
                }} 
                className="btn btn-primary"
                style={{ display: 'inline-flex', gap: '0.5rem', padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
              >
                <Printer size={15} /> Save ATS PDF
              </button>
            </div>

            {/* Paper Sheet Preview Target */}
            <div 
              className="ats-resume-print-target"
              style={{
                background: '#ffffff',
                color: '#111111',
                padding: '3rem 2.5rem',
                boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
                borderRadius: '8px',
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize: '11.5pt',
                lineHeight: '1.5',
                width: '100%',
                maxWidth: '850px',
                margin: '0 auto',
                border: '1px solid #ddd',
                boxSizing: 'border-box',
                textAlign: 'left'
              }}
            >
              {/* Header Centered */}
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '20pt', fontWeight: 'bold', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif' }}>
                  {atsResume.name || 'YOUR NAME'}
                </h2>
                <div style={{ fontSize: '9.5pt', color: '#222222' }}>
                  {atsResume.email && <span>{atsResume.email}</span>}
                  {atsResume.phone && <span> &bull; {atsResume.phone}</span>}
                  {atsResume.linkedin && <span> &bull; {atsResume.linkedin}</span>}
                  {atsResume.github && <span> &bull; {atsResume.github}</span>}
                </div>
              </div>

              {/* Summary Section */}
              {atsResume.summary && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '11pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #111111', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif', paddingBottom: '0.1rem' }}>
                    Professional Summary
                  </h3>
                  <p style={{ margin: '0', fontSize: '10pt', textAlign: 'justify', color: '#111111' }}>{atsResume.summary}</p>
                </div>
              )}

              {/* Skills Section */}
              {atsResume.skills && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '11pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #111111', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif', paddingBottom: '0.1rem' }}>
                    Technical Skills
                  </h3>
                  <p style={{ margin: '0', fontSize: '10pt', color: '#111111' }}>
                    <strong>Skills:</strong> {atsResume.skills}
                  </p>
                </div>
              )}

              {/* Experience Section */}
              {atsResume.experience.length > 0 && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '11pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #111111', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif', paddingBottom: '0.1rem' }}>
                    Professional Experience
                  </h3>
                  {atsResume.experience.map((exp, idx) => (
                    <div key={idx} style={{ marginBottom: '0.85rem', pageBreakInside: 'avoid' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10.5pt', color: '#111111' }}>
                        <span>{exp.role}</span>
                        <span>{exp.duration}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontStyle: 'italic', fontSize: '10pt', color: '#222222', marginBottom: '0.2rem' }}>
                        <span>{exp.company}</span>
                      </div>
                      <ul style={{ margin: '0', paddingLeft: '1.25rem', fontSize: '9.5pt', listStyleType: 'disc', color: '#111111' }}>
                        {exp.description.split('\n').filter(bullet => bullet.trim()).map((bullet, bIdx) => (
                          <li key={bIdx} style={{ marginBottom: '0.15rem', textAlign: 'justify' }}>
                            {bullet.replace(/^-\s*/, '')}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Projects Section */}
              {atsResume.projects.length > 0 && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '11pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #111111', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif', paddingBottom: '0.1rem' }}>
                    Projects
                  </h3>
                  {atsResume.projects.map((proj, idx) => (
                    <div key={idx} style={{ marginBottom: '0.85rem', pageBreakInside: 'avoid' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10.5pt', color: '#111111' }}>
                        <span>{proj.title}</span>
                        {proj.technologies && <span style={{ fontWeight: 'normal', fontStyle: 'italic', fontSize: '9.5pt', color: '#333333' }}>{proj.technologies}</span>}
                      </div>
                      <ul style={{ margin: '0.15rem 0 0 0', paddingLeft: '1.25rem', fontSize: '9.5pt', listStyleType: 'disc', color: '#111111' }}>
                        {proj.description.split('\n').filter(bullet => bullet.trim()).map((bullet, bIdx) => (
                          <li key={bIdx} style={{ marginBottom: '0.15rem', textAlign: 'justify' }}>
                            {bullet.replace(/^-\s*/, '')}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Education Section */}
              {atsResume.education.length > 0 && (
                <div style={{ marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '11pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #111111', margin: '0 0 0.4rem 0', fontFamily: 'Arial, sans-serif', paddingBottom: '0.1rem' }}>
                    Education
                  </h3>
                  {atsResume.education.map((edu, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10pt', marginBottom: '0.35rem', pageBreakInside: 'avoid', color: '#111111' }}>
                      <div>
                        <strong>{edu.institution}</strong> &mdash; <em>{edu.degree}</em>
                        {edu.score && <span> ({edu.score})</span>}
                      </div>
                      <span>{edu.year}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
