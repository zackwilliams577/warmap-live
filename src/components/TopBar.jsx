import { REGIONS } from '../constants/regions';

export default function TopBar({ regionIdx, setRegionIdx, countdown, loading }) {
  return (
    <div className="topbar">
      <div className="topbar-logo">
        <span className="logo-hex">⬡</span>
        <span className="logo-text">WARMAP</span>
        <span className="logo-sub">LIVE</span>
      </div>

      <nav className="topbar-nav">
        {REGIONS.map((r, i) => (
          <button
            key={r.label}
            className={`nav-btn ${regionIdx === i ? 'active' : ''}`}
            onClick={() => setRegionIdx(i)}
          >
            {r.label}
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <div className="live-badge">
          <span className="live-dot" />
          LIVE
        </div>
        <div className={`refresh-badge ${loading ? 'loading' : ''}`}>
          {loading ? '↻' : `↻${countdown}s`}
        </div>
        <div className="utc-badge">UTC</div>
      </div>
    </div>
  );
}
