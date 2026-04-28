import { useState, useRef } from 'react';
import { UploadCloud, CheckCircle, Fingerprint, FileVideo, FileImage } from 'lucide-react';
import './Upload.css';

const API_BASE = 'http://localhost:5000/api';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, uploading, processing, complete
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus('idle');
      setResult(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setStatus('idle');
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus('uploading');
    
    // Simulate upload delay
    setTimeout(async () => {
      setStatus('processing');
      
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch(`${API_BASE}/assets/upload`, {
          method: 'POST',
          body: formData,
        });
        
        const data = await response.json();
        
        if (response.ok) {
          setResult(data.asset);
          setStatus('complete');
        } else {
          console.error(data.error);
          setStatus('idle');
        }
      } catch (error) {
        console.error('Upload failed:', error);
        setStatus('idle');
      }
    }, 1000);
  };

  return (
    <div className="upload-page">
      <header className="page-header">
        <h1>Protect New Asset</h1>
        <p>Upload a sports image or video to generate a secure AI fingerprint.</p>
      </header>

      <div className="upload-content">
        <div 
          className={`upload-zone glass-panel ${file ? 'has-file' : ''}`}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => status === 'idle' && fileInputRef.current.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
            accept="video/*,image/*"
          />
          
          {status === 'idle' && !file && (
            <div className="upload-prompt">
              <UploadCloud size={64} className="upload-icon" />
              <h3>Drag & drop your file here</h3>
              <p>or click to browse from your computer</p>
              <span className="file-types">Supports MP4, AVI, JPG, PNG</span>
            </div>
          )}

          {file && status === 'idle' && (
            <div className="file-preview">
              {file.type.startsWith('video') ? <FileVideo size={48} /> : <FileImage size={48} />}
              <h3>{file.name}</h3>
              <p>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              <button className="btn-primary" onClick={(e) => { e.stopPropagation(); handleUpload(); }}>
                Start Protection Process
              </button>
            </div>
          )}

          {status === 'uploading' && (
            <div className="processing-state">
              <div className="loader"></div>
              <h3>Uploading secure asset...</h3>
            </div>
          )}

          {status === 'processing' && (
            <div className="processing-state">
              <Fingerprint size={64} className="fingerprint-icon scanning" />
              <h3>Generating AI Fingerprint</h3>
              <p className="scan-text">Analyzing perceptual hashes and visual markers...</p>
              <div className="scan-line"></div>
            </div>
          )}

          {status === 'complete' && result && (
            <div className="success-state">
              <CheckCircle size={64} className="success-icon" />
              <h3>Asset Protected Successfully</h3>
              <div className="fingerprint-result glass-panel">
                <span className="label">Generated Hash ID:</span>
                <code className="hash-code">{result.fingerprint}</code>
              </div>
              <button className="btn-secondary" onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                setStatus('idle');
                setResult(null);
              }}>Protect Another Asset</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Upload;
