import { useMemo } from 'react';
import { TYPE_COLOR } from '../constants/colors';

export default function Ticker({ events }) {
  const items = useMemo(() => {
    if (!events.length) return ['Fetching live intelligence data...'];
    return events.map(e => e.headline);
  }, [events]);

  const text = items.join('  ●  ');

  return (
    <div className="ticker">
      <div className="ticker-label">FLASH</div>
      <div className="ticker-track">
        <span className="ticker-content">{text}&nbsp;&nbsp;&nbsp;{text}</span>
      </div>
    </div>
  );
}
