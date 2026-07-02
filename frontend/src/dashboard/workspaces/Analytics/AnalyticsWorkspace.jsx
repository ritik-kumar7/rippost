import { useState } from 'react';
import { FiTrendingUp, FiClock, FiGrid, FiActivity, FiZap } from 'react-icons/fi';

const MOCK_CREDIT_LOGS = [
  { id: 'log-1', action: 'YouTube Repurpose', cost: 10, date: 'Jun 30, 2026', time: '14:23', status: 'Success' },
  { id: 'log-2', action: 'LinkedIn Repurpose', cost: 10, date: 'Jun 30, 2026', time: '14:15', status: 'Success' },
  { id: 'log-3', action: 'Multi-Channel Repurpose', cost: 30, date: 'Jun 28, 2026', time: '09:44', status: 'Success' },
  { id: 'log-4', action: 'Twitter Thread Adaption', cost: 10, date: 'Jun 27, 2026', time: '18:12', status: 'Success' },
  { id: 'log-5', action: 'Newsletter Outline', cost: 10, date: 'Jun 25, 2026', time: '11:05', status: 'Success' },
];

export default function AnalyticsWorkspace({ assets = [], creditsRemaining }) {
  const creditsUsed = 500 - creditsRemaining;
  const contentCount = assets.length || 5; // Fallback to 5 mock items for visual beauty
  const hoursSaved = (contentCount * 3.5).toFixed(1);

  // Platform distribution mock data
  const platformStats = [
    { name: 'YouTube', count: 12, percent: 40, color: '#ff0000' },
    { name: 'LinkedIn', count: 9, percent: 30, color: '#0a66c2' },
    { name: 'Twitter (X)', count: 6, percent: 20, color: '#000000' },
    { name: 'Newsletter', count: 3, percent: 10, color: '#ff9900' },
  ];

  return (
    <div className="db-workspace-analytics">
      <div className="workspace-header-simple">
        <h2 className="workspace-title">Analytics & Usage Logs</h2>
        <p className="workspace-subtitle">Track your content generation productivity metrics, credit spending, and account growth.</p>
      </div>

      {/* Mini Stats Cards */}
      <div className="analytics-stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon-box">
            <FiActivity />
          </div>
          <div className="stat-card__content">
            <span className="stat-lbl">Scripts Generated</span>
            <h3 className="stat-val">{contentCount}</h3>
            <span className="stat-sub text-green">
              <FiTrendingUp /> +14% this week
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon-box">
            <FiZap />
          </div>
          <div className="stat-card__content">
            <span className="stat-lbl">Credits Invested</span>
            <h3 className="stat-val">{creditsUsed}</h3>
            <span className="stat-sub">Out of 500 allocated</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon-box">
            <FiClock />
          </div>
          <div className="stat-card__content">
            <span className="stat-lbl">Estimated Hours Saved</span>
            <h3 className="stat-val">{hoursSaved} hrs</h3>
            <span className="stat-sub text-green">Based on 3.5h/script writing speed</span>
          </div>
        </div>
      </div>

      <div className="analytics-details-grid">
        {/* Productivity Chart Card */}
        <div className="db-card-panel chart-card">
          <h3 className="panel-section-title">Weekly Credit Spending</h3>
          
          {/* Custom SVG Line Chart */}
          <div className="svg-chart-container">
            <svg viewBox="0 0 500 200" className="analytics-svg-chart">
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#efeee2" strokeDasharray="3,3" />
              <line x1="40" y1="70" x2="480" y2="70" stroke="#efeee2" strokeDasharray="3,3" />
              <line x1="40" y1="120" x2="480" y2="120" stroke="#efeee2" strokeDasharray="3,3" />
              <line x1="40" y1="170" x2="480" y2="170" stroke="#e4e2d4" />

              {/* Chart Line Path */}
              <path
                d="M 60 150 Q 130 90, 200 120 T 340 50 T 470 30"
                fill="none"
                stroke="#1a1c17"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Area Under Path */}
              <path
                d="M 60 150 Q 130 90, 200 120 T 340 50 T 470 30 L 470 170 L 60 170 Z"
                fill="url(#chart-gradient)"
                opacity="0.06"
              />

              {/* Data points */}
              <circle cx="60" cy="150" r="5" fill="#1a1c17" />
              <circle cx="200" cy="120" r="5" fill="#1a1c17" />
              <circle cx="340" cy="50" r="5" fill="#1a1c17" />
              <circle cx="470" cy="30" r="5" fill="#1a1c17" />

              {/* Axis labels */}
              <text x="60" y="190" fontSize="10" fill="#8e9184" textAnchor="middle">Mon</text>
              <text x="200" y="190" fontSize="10" fill="#8e9184" textAnchor="middle">Wed</text>
              <text x="340" y="190" fontSize="10" fill="#8e9184" textAnchor="middle">Fri</text>
              <text x="470" y="190" fontSize="10" fill="#8e9184" textAnchor="middle">Sun</text>

              {/* Gradients */}
              <defs>
                <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1a1c17" />
                  <stop offset="100%" stopColor="#1a1c17" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Platform Share Card */}
        <div className="db-card-panel platform-share-card">
          <h3 className="panel-section-title">Platform Distribution</h3>
          
          <div className="platform-share-list">
            {platformStats.map(stat => (
              <div key={stat.name} className="platform-share-item">
                <div className="share-item-meta">
                  <span className="platform-color-dot" style={{ backgroundColor: stat.color }} />
                  <span className="platform-name-lbl">{stat.name}</span>
                  <span className="platform-count-lbl">{stat.count} items ({stat.percent}%)</span>
                </div>
                <div className="share-progress-bar">
                  <div className="share-progress-bar-fill" style={{ 
                    width: `${stat.percent}%`,
                    backgroundColor: stat.color
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Audit Usage Logs Table */}
      <div className="db-card-panel usage-logs-panel">
        <h3 className="panel-section-title">Audit Credit Logs</h3>
        <div className="table-responsive">
          <table className="db-table">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Cost</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CREDIT_LOGS.map(log => (
                <tr key={log.id}>
                  <td className="font-medium">{log.action}</td>
                  <td className="color-orange">-{log.cost} credits</td>
                  <td>{log.date}</td>
                  <td>{log.time}</td>
                  <td>
                    <span className="badge-status status-success">{log.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
