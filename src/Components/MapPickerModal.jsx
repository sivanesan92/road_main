import React, { useEffect, useRef, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const FALLBACK_LOCATION = [13.262055, 80.106812]; // Chennai

// Handles map clicks
const ClickHandler = ({ onSelect }) => {
  useMapEvents({
    click(e) {
      onSelect([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
};

const MapPickerModal = ({ onClose, onSelect, initialLocation }) => {
  const mapRef = useRef(null);

  const [position, setPosition] = useState(initialLocation);
  const [address, setAddress] = useState('Click on map to select location');

  // Initial centering logic
  useEffect(() => {
    if (initialLocation) {
      setPosition(initialLocation);
      mapRef.current?.setView(initialLocation, 17);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = [pos.coords.latitude, pos.coords.longitude];
        setPosition(loc);
        mapRef.current?.setView(loc, 16);
      },
      () => {
        setPosition(FALLBACK_LOCATION);
        mapRef.current?.setView(FALLBACK_LOCATION, 15);
      },
      { enableHighAccuracy: true }
    );
  }, [initialLocation]);

  // Reverse geocode ONLY after click
  const reverseGeocode = async (lat, lng) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      const data = await res.json();
      setAddress(data.display_name || 'Unknown road');
    } catch {
      setAddress('Unable to fetch address');
    }
  };

  // When position changes (by click)
  useEffect(() => {
    if (!position) return;
    reverseGeocode(position[0], position[1]);
    mapRef.current?.setView(position, 17);
  }, [position]);

  return (
    <div className="fixed inset-0 bg-black/40 z-[3000] flex items-center justify-center">
      <div className="bg-white w-[90%] max-w-3xl rounded-2xl overflow-hidden">

        <div className="p-4 font-bold border-b">
          Click on Map to Select Exact Location
        </div>

        <MapContainer
          center={initialLocation || FALLBACK_LOCATION}
          zoom={16}
          className="h-[400px]"
          whenCreated={(map) => (mapRef.current = map)}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <ClickHandler onSelect={setPosition} />

          {position && <Marker position={position} />}
        </MapContainer>

        <div className="p-4">
          <p className="text-sm text-gray-600 mb-3">
            📍 {address}
          </p>

          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              Cancel
            </button>

            <button
              onClick={() =>
                onSelect({
                  latitude: position[0],
                  longitude: position[1],
                  address,
                })
              }
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Confirm Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPickerModal;
