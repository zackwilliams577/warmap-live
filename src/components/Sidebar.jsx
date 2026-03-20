import { FILTERS, FILTER_LABELS } from '../constants/colors';
import FeedItem from './FeedItem';

export default function Sidebar({
  visible, pending, applyPending,
  selectedId, onSelect,
  filter, setFilter,
  search, setSearch,
  loading,
}) {
  return (
    <div className="sidebar">

      {/* FILTER ROW */}
      <div className="filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`fchip ${filter === f ? 'on' : ''}`}
            onClick={() => setFilter(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div className="search-wrap">
        <input
          className="search-input"
          placeholder="🔍  Search events..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* NEW EVENTS BANNER */}
      {pending.length > 0 && (
        <div className="new-bar" onClick={applyPending}>
          <span>● {pending.length} new events</span>
          <b>SHOW ↑</b>
        </div>
      )}

      {/* FEED */}
      <div className="feed">
        {loading && visible.length === 0 ? (
          <div className="feed-empty">
            <div className="spinner" />
            <span>Fetching live intelligence...</span>
          </div>
        ) : visible.length === 0 ? (
          <div className="feed-empty">No events found</div>
        ) : (
          <>
            <div className="feed-sep">Latest</div>
            {visible.slice(0, 5).map(e => (
              <FeedItem key={e.id} event={e} selected={e.id === selectedId} onSelect={onSelect} />
            ))}
            {visible.length > 5 && <div className="feed-sep">Earlier</div>}
            {visible.slice(5).map(e => (
              <FeedItem key={e.id} event={e} selected={e.id === selectedId} onSelect={onSelect} />
            ))}
          </>
        )}
      </div>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <span><b>{visible.length}</b> events</span>
      </div>
    </div>
  );
}
