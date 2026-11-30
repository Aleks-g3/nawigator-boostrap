import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import type { ContactInfo } from '../data/site';

// Leaflet's default marker icon resolves to a path relative to the CSS file.
// Under a bundler the CSS is no longer served from `node_modules/leaflet`, so
// the icon would 404. Pin the default icon to the bundled PNGs instead.
L.Marker.prototype.options.icon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const position: [number, number] = [54.82174574632172, 18.23176067318607];

interface MapProps {
  info: ContactInfo;
}

export function Map({ info }: MapProps) {
  const popupLines = [info.name, info.street, info.city];

  return (
    <div role="region" aria-label="Mapa lokalizacji D.W. Nawigator">
      <p className="visually-hidden">
        Lokalizacja: {info.street}, {info.city}.
      </p>
      <MapContainer
        style={{ height: '300px' }}
        center={position}
        zoom={13}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            {popupLines.map((line, idx) => (
              <span key={idx}>
                {line} <br />
              </span>
            ))}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;
