import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import { TYPE_COLOR, TYPE_BG } from '../constants/colors';
import 'leaflet/dist/leaflet.css';

function FlyController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.8 });
  }, [center, zoom]);
  return null;
}

export default function WarMap({ visible, selectedId, onPinClick, flyTo, flyZoom }) {
  return (
    <MapContainer
      center={[32, 53]}
      zoom={6}
      style={{ width: '100%', height: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution=""
      />
      <FlyController center={flyTo} zoom={flyZoom} />

      {visible.map(e => {
        if (!e.lat || !e.lng) return null;
        const col = TYPE_COLOR[e.type] || TYPE_COLOR.other;
        const bg  = TYPE_BG[e.type]   || TYPE_BG.other;
        const sel = e.id === selectedId;

        return (
          <CircleMarker
            key={e.id}
            center={[e.lat, e.lng]}
            radius={sel ? 10 : 7}
            fillColor={col}
            fillOpacity={1}
            color={sel ? '#ffffff' : 'rgba(255,255,255,0.25)'}
            weight={sel ? 2.5 : 1.5}
            eventHandlers={{ click: () => onPinClick(e.id) }}
          >
            <Popup className="war-popup">
              <div className="popup-inner">
                <div className="popup-type" style={{ color: col, background: bg }}>
                  {e.type.toUpperCase()}
                </div>
                <div className="popup-headline">{e.headline}</div>
                <div className="popup-body">{e.summary}</div>
                <div className="popup-footer">
                  <span>📡 {e.source}</span>
                  <span>🕐 {e.time}</span>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
