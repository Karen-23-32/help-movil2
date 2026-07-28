import { useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function Mapa({ id = "map", origenCoords = [19.0583, -98.1531], destinoCoords = [19.0601, -98.1402] }) {
  useEffect(() => {
    const container = L.DomUtil.get(id);
    if (container != null) {
      container._leaflet_id = null;
    }

    const map = L.map(id, {
      zoomControl: true,
      dragging: !L.Browser.mobile,
      tap: false
    }).setView(origenCoords, 14);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    L.marker(origenCoords).addTo(map);
    L.marker(destinoCoords).addTo(map);

    L.polyline([origenCoords, destinoCoords], {
      color: '#8A2BE2',
      weight: 5,
      opacity: 0.8
    }).addTo(map);

    // Forzar a Leaflet a recalcular el tamaño por si la tarjeta se renderiza despacio
    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      map.remove();
    };
  }, [id, origenCoords, destinoCoords]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '160px', margin: '10px 0', borderRadius: '8px', overflow: 'hidden', border: '1px solid #eee' }}>
      <div id={id} style={{ width: '100%', height: '100%' }}></div>
    </div>
  );
}