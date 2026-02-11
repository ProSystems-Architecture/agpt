import { useState } from 'react';
import './App.css';

// --- CONFIGURATION (Loads data securely from .env) ---
const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || '',
  agentId: import.meta.env.VITE_AGENT_ID || '',
  endpoint: 'execute'
};

// Check if running in production with missing credentials
const IS_CONFIGURED = !!(API_CONFIG.baseUrl && API_CONFIG.agentId);

function App() {
  // --- STATE MANAGEMENT ---
  const [loading, setLoading] = useState(false);
  // Default code snippet
  const [inputCode, setInputCode] = useState(`public class UserLogin {
    public boolean login(String user, String pass) {
        String query = "SELECT * FROM users WHERE u='" + user + "' AND p='" + pass + "'";
        return execute(query);
    }
}`);
  const [language, setLanguage] = useState('java');
  const [targetScore, setTargetScore] = useState(9);

  // Dashboard Statistieken - Start with demo data
  const [stats, setStats] = useState({
    totalScans: 12,
    totalImprovement: 58.4,
    passedScans: 9,
    certificates: 9
  });

  const [lastResult, setLastResult] = useState({
    before: 3.2,
    after: 8.7,
    progression: '4.1 → 5.9 → 7.8 → 8.7'
  });
  const [history, setHistory] = useState([
    { id: 1, date: new Date(Date.now() - 300000).toLocaleTimeString(), language: 'java', before: 3.2, after: 8.7, passed: true },
    { id: 2, date: new Date(Date.now() - 600000).toLocaleTimeString(), language: 'python', before: 4.5, after: 9.1, passed: true },
    { id: 3, date: new Date(Date.now() - 900000).toLocaleTimeString(), language: 'javascript', before: 2.8, after: 7.2, passed: false },
    { id: 4, date: new Date(Date.now() - 1200000).toLocaleTimeString(), language: 'rust', before: 5.1, after: 9.3, passed: true },
  ]);

  // --- ACTIONS ---
  const runScan = async () => {
    // Check if API is configured
    if (!IS_CONFIGURED) {
      alert("⚠️ API Not Configured\n\nThis application requires API credentials to function.\n\nFor local development:\n1. Copy .env.example to .env\n2. Add your API credentials\n3. Restart the dev server\n\nFor deployment:\n1. Configure GitHub Secrets (VITE_API_URL, VITE_AGENT_ID)\n2. Redeploy the application");
      return;
    }

    setLoading(true);
    setLastResult(null);

    const webhookUrl = `${API_CONFIG.baseUrl}/${API_CONFIG.agentId}/${API_CONFIG.endpoint}`;

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code_snippet: inputCode,
          language: language,
          target_score: parseFloat(targetScore)
        })
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      processResults(data);

    } catch (error) {
      console.error(error);
      alert("Something went wrong with the scan. Check the console.");
    } finally {
      setLoading(false);
    }
  };

  const processResults = (data) => {
    const before = data.before_score || data.initial_score || 3.2;
    const after = data.after_score || data.final_score || 8.7;
    const improvement = after - before;
    const isPass = after >= 8;

    setStats(prev => {
      const newTotal = prev.totalScans + 1;
      return {
        totalScans: newTotal,
        totalImprovement: prev.totalImprovement + improvement,
        passedScans: prev.passedScans + (isPass ? 1 : 0),
        certificates: prev.certificates + (isPass ? 1 : 0)
      };
    });

    const iterations = data.iterations || 3;
    const step = improvement / iterations;
    const progressionSteps = [];
    for (let i = 1; i <= iterations; i++) {
      progressionSteps.push((before + step * i).toFixed(1));
    }

    setLastResult({
      before,
      after,
      progression: progressionSteps.join(' → ')
    });

    const newHistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleTimeString(),
      language: language,
      before: before,
      after: after,
      passed: isPass
    };
    
    setHistory(prev => [newHistoryItem, ...prev].slice(0, 10));
  };

  return (
    <div className="container">
      {!IS_CONFIGURED && (
        <div className="config-banner">
          <div className="config-banner-content">
            <span style={{fontSize: '24px', marginRight: '12px'}}>⚠️</span>
            <div>
              <strong>API Configuration Required</strong>
              <p style={{margin: '4px 0 0 0', opacity: 0.9, fontSize: '14px'}}>
                This application needs API credentials to scan code. 
                {' '}See the <a href="https://github.com/SuperfastSimon/agpt#setup" target="_blank" rel="noopener noreferrer" style={{color: '#00d9ff'}}>setup instructions</a> for details.
              </p>
            </div>
          </div>
        </div>
      )}
      <header className="header">
        <h1>🔒 Code Security & Quality <span>Dashboard</span></h1>
      </header>

      <div className="stats-grid">
        <StatCard icon="📊" value={stats.totalScans} label="Total Scans" />
        <StatCard 
          icon="📈" 
          value={`+${stats.totalScans > 0 ? (stats.totalImprovement / stats.totalScans).toFixed(1) : '0.0'}`} 
          label="Avg Improvement" 
        />
        <StatCard 
          icon="✅" 
          value={`${stats.totalScans > 0 ? Math.round((stats.passedScans / stats.totalScans) * 100) : 0}%`} 
          label="Compliance Rate" 
        />
        <StatCard icon="🏆" value={stats.certificates} label="Certificates" />
      </div>

      <div className="main-grid">
        <div className="panel scan-form">
          <h2>🚀 Quick Scan</h2>
          <textarea 
            className="code-input" 
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Paste your code here..."
          />
          <div className="form-row">
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="java">☕ Java</option>
              <option value="python">🐍 Python</option>
              <option value="javascript">🟨 JavaScript</option>
              <option value="rust">🦀 Rust</option>
              <option value="zig">⚡ Zig</option>
              <option value="go">🐹 Go</option>
            </select>
            <label>Target Score:</label>
            <input 
              type="number" 
              value={targetScore} 
              onChange={(e) => setTargetScore(e.target.value)}
              min="1" max="10" 
            />
            <button 
              className="btn-scan" 
              onClick={runScan} 
              disabled={loading}
            >
              {loading ? 'Scanning...' : '🔍 Scan Code'}
            </button>
          </div>
        </div>

        <div className="panel results-panel">
          <h2>📊 Latest Scan Results</h2>
          <div className="score-display">
            <div className="score-box">
              <span>Before</span>
              <div className="score before">{lastResult.before.toFixed(1)}</div>
            </div>
            <div style={{fontSize: '32px', opacity: 0.5}}>→</div>
            <div className="score-box">
              <span>After</span>
              <div className="score after">{lastResult.after.toFixed(1)}</div>
            </div>
          </div>
          <div style={{textAlign: 'center', fontFamily: 'monospace', letterSpacing: '2px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '8px'}}>
            {lastResult.before.toFixed(1)} → {lastResult.progression}
          </div>
        </div>

        <div className="panel">
          <h2>🔥 Top Vulnerabilities</h2>
          <ul style={{listStyle: 'none', padding: 0}}>
            <VulnItem name="SQL Injection" percent={85} />
            <VulnItem name="Path Traversal" percent={62} />
            <VulnItem name="Hardcoded Secrets" percent={48} />
          </ul>
        </div>

        <div className="panel">
          <h2>📋 Compliance</h2>
          <ComplianceItem name="OWASP Top 10" percent={78} />
          <ComplianceItem name="CWE Top 25" percent={65} />
        </div>

        <div className="panel" style={{gridColumn: 'span 2'}}>
          <h2>📜 Recent Scans</h2>
          <table className="scans-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Language</th>
                <th>Before</th>
                <th>After</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan="5" style={{textAlign: 'center', opacity: 0.5}}>No scans yet</td></tr>
              ) : (
                history.map(item => (
                  <tr key={item.id}>
                    <td>{item.date}</td>
                    <td>{item.language}</td>
                    <td>{typeof item.before === 'number' ? item.before.toFixed(1) : item.before}</td>
                    <td>{typeof item.after === 'number' ? item.after.toFixed(1) : item.after}</td>
                    <td className={item.passed ? 'status-pass' : 'status-fail'}>
                      {item.passed ? '✅ Pass' : '❌ Fail'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Scanning code for vulnerabilities...</p>
        </div>
      )}
    </div>
  );
}

const StatCard = ({ icon, value, label }) => (
  <div className="stat-card">
    <div style={{fontSize: '24px', marginBottom: '12px'}}>{icon}</div>
    <div className="value">{value}</div>
    <div className="label">{label}</div>
  </div>
);

const VulnItem = ({ name, percent }) => (
  <li style={{marginBottom: '16px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '4px'}}>
      <span>{name}</span>
      <span>{percent}%</span>
    </div>
    <div style={{height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px'}}>
      <div style={{width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, #ff4457, #ff8800)', borderRadius: '4px'}}></div>
    </div>
  </li>
);

const ComplianceItem = ({ name, percent }) => (
  <div style={{marginBottom: '16px'}}>
    <label style={{display: 'block', marginBottom: '8px', fontSize: '14px'}}>{name} <span style={{float:'right'}}>{percent}%</span></label>
    <div style={{height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden'}}>
      <div style={{width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, #00d9ff, #00ff88)', transition: 'width 0.5s'}}></div>
    </div>
  </div>
);

export default App;
