import React, { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Polyline,
  Popup,
} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// ---------------- CONFIG ----------------
const FALLBACK_LOCATION = [13.2621671, 80.1111276]; // Chennai

const SEVERITY_COLORS = {
  HIGH: 'red',
  MEDIUM: 'orange',
  LOW: 'green',
};

// Segment half-length in degrees (~50 meters)
const SEGMENT_OFFSET = 0.00045;

// ---------------------------------------

const RoadSegmentMap = () => {
  const [segments, setSegments] = useState([]);

  /* ---------------- FETCH COMPLAINT DATA ---------------- */
  useEffect(() => {
    fetch('http://localhost:8080/api/users/complaints/map-points')
      .then((res) => res.json())
      .then((data) => {
        console.log('Raw API data:', data);

        const cleaned = data
          .filter(
            (c) =>
              c.latitude &&
              c.longitude &&
              c.latitude !== 0 &&
              c.longitude !== 0
          )
          .map((c) => ({
            lat: Number(c.latitude),
            lng: Number(c.longitude),
            severity: c.severity
              ? c.severity.toUpperCase()
              : 'LOW',
          }));

        console.log('Processed segments:', cleaned);
        setSegments(cleaned);
      })
      .catch((err) => {
        console.error('Error loading map data:', err);
      });
  }, []);

  /* ---------------- CREATE ROAD SEGMENT ---------------- */
  const createSegment = (lat, lng) => {
    return [
      [lat - SEGMENT_OFFSET, lng],
      [lat + SEGMENT_OFFSET, lng],
    ];
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div className="w-screen h-screen relative">
      <MapContainer
        center={FALLBACK_LOCATION}
        zoom={14}
        className="w-full h-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

         {/* 🚧 SEGMENT-BASED ROAD COLOURING */}
        {/* {segments.map((s, index) => (
          <Polyline
            key={index}
            positions={createSegment(s.lat, s.lng)}
            pathOptions={{
              color: SEVERITY_COLORS[s.severity],
              weight: 7,
              opacity: 0.9,
            }}
          >
            <Popup>
              <div className="text-sm">
                <b>Severity:</b> {s.severity}
                <br />
                <span className="font-mono text-xs">
                  {s.lat.toFixed(5)}, {s.lng.toFixed(5)}
                </span>
              </div>
            </Popup>
          </Polyline>
        ))}  */}
      </MapContainer>

      {/* 🧭 LEGEND */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg text-sm z-[2000]">
        <p>🟢 Low Severity</p>
        <p>🟠 Medium Severity</p>
        <p>🔴 High Severity</p>
        <p className="text-xs mt-2 text-gray-500">
          Segment-based road view
        </p>
      </div>
    </div>
  );
};

export default RoadSegmentMap;
