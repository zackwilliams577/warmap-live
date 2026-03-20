import { useState, useEffect, useRef, useCallback } from 'react';
import { REGIONS } from '../constants/regions';
import { parseWarEvents } from '../utils/parseJson';

export function useWarNews() {
  const [regionIdx, setRegionIdx]   = useState(0);
  const [events, setEvents]         = useState([]);
  const [pending, setPending]       = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter]         = useState('all');
  const [search, setSearch]         = useState('');
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const [countdown, setCountdown]   = useState(20);
  const [flyTo, setFlyTo]           = useState(REGIONS[0].center);
  const [flyZoom, setFlyZoom]       = useState(REGIONS[0].zoom);

  const isFetching = useRef(false);
  const timerRef   = useRef(null);

  const fetchEvents = useCallback(async (isRefresh = false) => {
    if (isFetching.current) return;
    isFetching.current = true;
    if (!isRefresh) setLoading(true);
    setError('');

    try {
      const region = REGIONS[regionIdx];
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 2000,
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
          messages: [{
            role: 'user',
            content: `You are a war news aggregator. Search the web for 10 recent events about: "${region.q}". Return ONLY a raw JSON array starting with [ — no markdown, no text before or after. Each item: headline (max 12 words), summary (2 sentences), type (airstrike|explosion|military|political|casualties|other), location (City, Country), lat (number), lng (number), source (outlet name), time (e.g. "2 hours ago").`
          }]
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      const text = (data.content || [])
        .filter(b => b.type === 'text')
        .map(b => b.text)
        .join('\n');

      const parsed = parseWarEvents(text);
      const stamped = parsed.map((e, i) => ({
        ...e,
        id: 'e' + Date.now() + '_' + i,
        fetchedAt: Date.now()
      }));

      if (isRefresh && events.length > 0) {
        setPending(stamped);
      } else {
        setEvents(stamped);
      }
    } catch (e) {
      setError(e.message);
    }

    isFetching.current = false;
    setLoading(false);
  }, [regionIdx, events.length]);

  // Auto-refresh countdown — resets whenever events or region changes
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    let n = 20;
    setCountdown(20);
    timerRef.current = setInterval(() => {
      n--;
      setCountdown(n);
      if (n <= 0) {
        clearInterval(timerRef.current);
        fetchEvents(true);
      }
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [events, regionIdx]);

  // Reset state and fetch fresh on region change
  useEffect(() => {
    setEvents([]);
    setPending([]);
    setSelectedId(null);
    setFilter('all');
    setSearch('');
    setFlyTo(REGIONS[regionIdx].center);
    setFlyZoom(REGIONS[regionIdx].zoom);
    fetchEvents(false);
  }, [regionIdx]);

  // Apply pending events when user clicks "SHOW ↑"
  const applyPending = () => {
    setEvents(prev => [...pending, ...prev].slice(0, 40));
    setPending([]);
  };

  // Bidirectional sync: feed ↔ map
  const selectEvent = (id, scrollFeed = true) => {
    setSelectedId(id);
    const ev = events.find(e => e.id === id);
    if (!ev) return;
    if (ev.lat && ev.lng) {
      setFlyTo([ev.lat, ev.lng]);
      setFlyZoom(9);
    }
    if (scrollFeed) {
      const el = document.querySelector(`[data-id="${id}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  // Filtered events for feed and map
  const visible = events.filter(e => {
    const mf = filter === 'all' || e.type === filter;
    const ms = !search ||
      e.headline?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());
    return mf && ms;
  });

  return {
    regionIdx, setRegionIdx,
    events, visible, pending, applyPending,
    selectedId, selectEvent,
    filter, setFilter,
    search, setSearch,
    loading, error, countdown,
    flyTo, flyZoom,
  };
}
