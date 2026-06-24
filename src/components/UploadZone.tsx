import React, { useState, useRef } from 'react';
import { Upload, FileText, History, Trash2, ArrowRight } from 'lucide-react';

interface HistoryItem {
  id: string;
  name: string;
  topRole: string;
  atsScore: number;
  overallScore: number;
  date: string;
}

interface UploadZoneProps {
  onAnalyze: (file: File | null, text: string) => void;
  isLoading: boolean;
  loadingStep: string;
  historyList: HistoryItem[];
  onSelectHistory: (id: string) => void;
  onDeleteHistory: (id: string) => void;
  onCreateScratch: () => void;
}

export default function UploadZone({
  onAnalyze,
  isLoading,
  loadingStep,
  historyList,
  onSelectHistory,
  onDeleteHistory,
  onCreateScratch
}: UploadZoneProps) {
  const [pasteText, setPasteText] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf" || file.type === "text/plain") {
        setSelectedFile(file);
        setShowPaste(false);
      } else {
        alert("Only PDF and TXT files are supported.");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setShowPaste(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showPaste) {
      if (!pasteText.trim()) return alert("Please paste resume text.");
      onAnalyze(null, pasteText);
    } else {
      if (!selectedFile) return alert("Please select or drop a resume file.");
      onAnalyze(selectedFile, '');
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {/* Ambient Decorative Background Orbs */}
      <div className="bg-glow-orb bg-glow-orb-primary" />
      <div className="bg-glow-orb bg-glow-orb-secondary" />

      <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: historyList.length > 0 ? '1.8fr 1.2fr' : '1fr', gap: '2rem' }}>
        
        {/* Upload/Paste Form Card */}
        <div className="glass-card" style={{ padding: '2.5rem', position: 'relative' }}>
          {/* Glowing Gradient Accent Line */}
          <div className="glass-card-header-bar" />

          <h2 style={{ fontSize: '2.25rem', fontFamily: 'var(--font-display)', marginBottom: '0.5rem', color: '#fff' }}>
            Resume Intelligence Analyzer
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Upload your resume (PDF/TXT) or paste plain text. Our AI will conduct a comprehensive career, ATS compatibility, and interview readiness audit.
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Toggle Upload vs Paste */}
            <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.25rem' }}>
              <button
                type="button"
                onClick={() => { setShowPaste(false); setSelectedFile(null); }}
                className={`btn ${!showPaste ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }}
              >
                <Upload size={18} /> File Upload
              </button>
              <button
                type="button"
                onClick={() => { setShowPaste(true); setSelectedFile(null); }}
                className={`btn ${showPaste ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }}
              >
                <FileText size={18} /> Paste Text
              </button>
            </div>

            {/* Form Content Area */}
            {!showPaste ? (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileSelect}
                className="drag-zone-pattern"
                style={{
                  border: dragActive ? '2px dashed var(--primary)' : '2px dashed var(--border-color)',
                  borderRadius: '12px',
                  padding: '4rem 2rem',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: dragActive ? 'rgba(99, 102, 241, 0.08)' : 'rgba(255, 255, 255, 0.01)',
                  transition: 'var(--transition)',
                  boxShadow: selectedFile ? '0 0 25px rgba(99, 102, 241, 0.08)' : 'none'
                }}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.txt"
                  style={{ display: 'none' }}
                />
                <Upload 
                  size={52} 
                  style={{ 
                    margin: '0 auto 1.25rem', 
                    color: selectedFile ? 'var(--primary)' : 'var(--text-muted)',
                    transition: 'var(--transition)',
                    transform: dragActive ? 'scale(1.1)' : 'scale(1)'
                  }} 
                />
                {selectedFile ? (
                  <div>
                    <p style={{ fontWeight: 700, color: '#fff', marginBottom: '0.35rem', fontSize: '1.05rem' }}>{selectedFile.name}</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • Click to replace file
                    </p>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem', fontSize: '1.05rem' }}>
                      Drag & Drop your resume here
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Supports PDF and TXT formats (Max 10MB)
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', fontWeight: 600 }}>
                  Paste Resume Text Content
                </label>
                <textarea
                  placeholder="Paste the full text of your resume here..."
                  value={pasteText}
                  onChange={(e) => setPasteText(e.target.value)}
                  className="input-field"
                  style={{ minHeight: '220px', resize: 'vertical', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.6' }}
                />
              </div>
            )}

            {/* Submit Action Button */}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading || (!selectedFile && !showPaste) || (showPaste && !pasteText.trim())}
              style={{ width: '100%', padding: '1.1rem', fontSize: '1.15rem', gap: '0.75rem', borderRadius: '12px' }}
            >
              {isLoading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="spin-slow" style={{ display: 'inline-block', width: '22px', height: '22px', border: '3px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }}></span>
                  <span>{loadingStep || 'Analyzing Resume...'}</span>
                </span>
              ) : (
                <>
                  Start AI Resume Audit <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1.75rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginRight: '0.5rem' }}>Don't have a resume?</span>
            <button 
              type="button" 
              onClick={onCreateScratch}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary)',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem',
                textDecoration: 'underline',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              Build ATS Resume from Scratch &rarr;
            </button>
          </div>
        </div>

        {/* History Sidebar Panel */}
        {historyList.length > 0 && (
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: 'fit-content', maxHeight: '650px', position: 'relative', padding: '2rem 1.5rem' }}>
            {/* Glowing Accent Line */}
            <div className="glass-card-header-bar" style={{ background: 'linear-gradient(90deg, var(--secondary), var(--primary))' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <History size={20} style={{ color: 'var(--secondary)' }} />
              <h3 style={{ fontSize: '1.35rem', color: '#fff', fontFamily: 'var(--font-display)' }}>Analysis History</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', overflowY: 'auto', maxHeight: '480px', paddingRight: '0.25rem' }}>
              {historyList.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '1.1rem',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'var(--transition)',
                    cursor: 'pointer'
                  }}
                  className="history-item-card"
                  onClick={() => onSelectHistory(item.id)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FileText size={15} style={{ color: 'var(--primary)' }} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '170px' }}>
                        {item.name}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                      {new Date(item.date).toLocaleDateString()}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px', fontWeight: 500 }}>
                      {item.topRole}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginLeft: '0.5rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ATS Score</div>
                      <div style={{ fontWeight: 800, color: item.atsScore >= 80 ? 'var(--success)' : item.atsScore >= 60 ? 'var(--warning)' : 'var(--danger)', fontSize: '1.05rem' }}>
                        {item.atsScore}%
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Delete this report from your history?')) {
                          onDeleteHistory(item.id);
                        }
                      }}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: '0.35rem',
                        borderRadius: '6px',
                        transition: 'var(--transition)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
