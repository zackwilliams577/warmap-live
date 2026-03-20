import { TYPE_COLOR, TYPE_BG } from '../constants/colors';

export default function FeedItem({ event: e, selected, onSelect }) {
  const col = TYPE_COLOR[e.type] || TYPE_COLOR.other;
  const bg  = TYPE_BG[e.type]   || TYPE_BG.other;

  return (
    <div
      className={`feed-item ${selected ? 'selected' : ''}`}
      data-id={e.id}
      onClick={() => onSelect(e.id)}
    >
      <div className="feed-dot" style={{ background: col }} />
      <div className="feed-content">
        <div className="feed-headline">{e.headline}</div>
        <div className="feed-meta">
          <span className="feed-badge" style={{ color: col, background: bg }}>
            {e.type}
          </span>
          <span className="feed-source">{e.source}</span>
          <span className="feed-time">{e.time}</span>
        </div>
        <div className="feed-location">📍 {e.location}</div>
      </div>
    </div>
  );
}
