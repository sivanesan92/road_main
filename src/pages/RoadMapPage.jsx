// import React, { useEffect, useState, useRef } from 'react';
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
// } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// // Fix leaflet marker icons
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// });

// const RoadMapPage = () => {
//   const mapRef = useRef(null);

//   const [userLocation, setUserLocation] = useState(null);
//   const [selectedLocation, setSelectedLocation] = useState(null);

//   // Get user GPS (ONLY for centering)
//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         const loc = [
//           pos.coords.latitude,
//           pos.coords.longitude,
//         ];

//         setUserLocation(loc);
//         setSelectedLocation(loc);

//         // Move map to user location
//         if (mapRef.current) {
//           mapRef.current.setView(loc, 18);
//         }
//       },
//       (err) => {
//         console.error('Location error:', err);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 0,
//       }
//     );
//   }, []);

//   return (
//     <div className="w-screen h-screen relative">

//       <MapContainer
//         center={[13.2621671,80.1111276]}   // safe fallback
//         zoom={14}
//         className="w-full h-full"
//         whenCreated={(map) => {
//           mapRef.current = map;
//         }}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Draggable pin (EXACT location) */}
//         {selectedLocation && (
//           <Marker
//             position={selectedLocation}
//             draggable
//             eventHandlers={{
//               dragend: (e) => {
//                 const latlng = e.target.getLatLng();
//                 setSelectedLocation([latlng.lat, latlng.lng]);
//               },
//             }}
//           />
//         )}
//       </MapContainer>

//       {/* Info panel */}
//       {selectedLocation && (
//         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white px-5 py-3 rounded-xl shadow-xl z-[2000]">
//           <p className="text-sm text-gray-600">
//             Selected exact location
//           </p>
//           <p className="text-xs font-mono">
//             {selectedLocation[0].toFixed(6)}, {selectedLocation[1].toFixed(6)}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RoadMapPage;
// import React, { useEffect, useState, useRef } from 'react';
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
// } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// /* ---------------- LEAFLET ICON FIX ---------------- */
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// });

// /* ---------------- SEVERITY COLOR MAP ---------------- */
// const severityColorMap = {
//   HIGH: 'red',
//   MEDIUM: 'orange',
//   LOW: 'green',
// };

// /* ---------------- ICON FACTORY ---------------- */
// const getSeverityIcon = (severity) =>
//   new L.Icon({
//     iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${
//       severityColorMap[severity] || 'blue'
//     }.png`,
//     shadowUrl:
//       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
//     popupAnchor: [1, -34],
//   });

// const FALLBACK_LOCATION = [13.2621671, 80.1111276]; // Chennai

// /* ---------------- MAIN COMPONENT ---------------- */
// const RoadMapPage = () => {
//   const mapRef = useRef(null);

//   const [userLocation, setUserLocation] = useState(null);
//   const [complaints, setComplaints] = useState([]);

//   /* ----------- NORMALIZE + CLEAN API DATA ----------- */
//   const normalizeComplaints = (data) => {
//     return data
//       .filter(
//         (c) =>
//           c.latitude &&
//           c.longitude &&
//           c.latitude !== 0 &&
//           c.longitude !== 0
//       )
//       .map((c) => ({
//         latitude: Number(c.latitude),
//         longitude: Number(c.longitude),
//         severity: c.severity
//           ? c.severity.toUpperCase()
//           : 'LOW',
//       }));
//   };

//   /* ----------- USER LOCATION (CENTERING ONLY) ----------- */
//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         const loc = [
//           pos.coords.latitude,
//           pos.coords.longitude,
//         ];
//         setUserLocation(loc);

//         if (mapRef.current) {
//           mapRef.current.setView(loc, 15);
//         }
//       },
//       () => {
//         setUserLocation(FALLBACK_LOCATION);
//       },
//       { enableHighAccuracy: true }
//     );
//   }, []);

//   /* ----------- FETCH COMPLAINT MAP DATA ----------- */
//   useEffect(() => {
//     fetch('http://localhost:8080/api/users/complaints/map-points')
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error(`HTTP error! Status: ${res.status}`);
//         }
//         return res.json();
//       })
//       .then((data) => {
//         console.log('Raw API response:', data);

//         const cleaned = normalizeComplaints(data);
//         console.log('Cleaned complaints:', cleaned);

//         setComplaints(cleaned);
//       })
//       .catch((err) => {
//         console.error('Error fetching complaints:', err);
//       });
//   }, []);

//   /* ---------------- RENDER ---------------- */
//   return (
//     <div className="w-screen h-screen relative">
//       <MapContainer
//         center={userLocation || FALLBACK_LOCATION}
//         zoom={14}
//         className="w-full h-full"
//         whenCreated={(map) => {
//           mapRef.current = map;
//         }}
//       >
//         <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//         {/* 🚨 COMPLAINT MARKERS */}
//         {complaints.map((c, index) => (
//           <Marker
//             key={index}
//             position={[c.latitude, c.longitude]}
//             icon={getSeverityIcon(c.severity)}
//           >
//             <Popup>
//               <div className="text-sm">
//                 <p>
//                   <b>Severity:</b> {c.severity}
//                 </p>
//                 <p className="font-mono text-xs">
//                   {c.latitude.toFixed(6)}, {c.longitude.toFixed(6)}
//                 </p>
//               </div>
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>

//       {/* 🧭 LEGEND */}
//       <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg text-sm z-[2000]">
//         <p>🟢 Low Severity</p>
//         <p>🟠 Medium Severity</p>
//         <p>🔴 High Severity</p>
//       </div>
//     </div>
//   );
// };

// export default RoadMapPage;





















// import React, { useEffect, useState, useRef } from 'react';
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
// } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import L from 'leaflet';

// /* ---------------- LEAFLET ICON FIX ---------------- */
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl:
//     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// });

// /* ---------------- STATUS COLOR MAP ---------------- */
// const statusColorMap = {
//   PENDING: 'red',
//   IN_PROGRESS: 'orange',
//   RESOLVED: 'green',
// };

// /* ---------------- ICON FACTORY ---------------- */
// const getStatusIcon = (status) =>
//   new L.Icon({
//     iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${
//       statusColorMap[status] || 'blue'
//     }.png`,
//     shadowUrl:
//       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
//     popupAnchor: [1, -34],
//   });

// const FALLBACK_LOCATION = [13.2621671, 80.1111276]; // Chennai

// /* ---------------- MAIN COMPONENT ---------------- */
// const RoadMapPage = () => {
//   const mapRef = useRef(null);

//   const [userLocation, setUserLocation] = useState(null);
//   const [complaints, setComplaints] = useState([]);

//   /* ----------- DECIDE WHICH IMAGE TO SHOW ----------- */
//   const getImageToShow = (complaint) => {
//     if (complaint.status === 'RESOLVED') {
//       return complaint.afterImage;
//     }
//     return complaint.beforeImage;
//   };

//   /* ----------- NORMALIZE API DATA ----------- */
//   const normalizeComplaints = (data) => {
//     return data
//       .filter(
//         (c) =>
//           c.latitude &&
//           c.longitude &&
//           c.latitude !== 0 &&
//           c.longitude !== 0
//       )
//       .map((c) => ({
//         latitude: Number(c.latitude),
//         longitude: Number(c.longitude),
//         status: c.status ? c.status.toUpperCase() : 'PENDING',
//         beforeImage: c.beforeImagePath || null,
//         afterImage: c.afterImagePath || null,
//       }));
//   };

//   /* ----------- USER LOCATION (CENTER MAP) ----------- */
//   useEffect(() => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) => {
//         const loc = [
//           pos.coords.latitude,
//           pos.coords.longitude,
//         ];
//         setUserLocation(loc);

//         if (mapRef.current) {
//           mapRef.current.setView(loc, 14);
//         }
//       },
//       () => {
//         setUserLocation(FALLBACK_LOCATION);
//       },
//       { enableHighAccuracy: true }
//     );
//   }, []);

//   /* ----------- FETCH COMPLAINT MAP DATA ----------- */
//   useEffect(() => {
//     fetch('http://localhost:8080/api/users/complaints/map-points')
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error(`HTTP Error: ${res.status}`);
//         }
//         return res.json();
//       })
//       .then((data) => {
//         const cleaned = normalizeComplaints(data);
//         setComplaints(cleaned);
//       })
//       .catch((err) => {
//         console.error('Error fetching complaints:', err);
//       });
//   }, []);

//   /* ---------------- RENDER ---------------- */
//   return (
//     <div className="w-screen h-screen relative">
//       <MapContainer
//         center={userLocation || FALLBACK_LOCATION}
//         zoom={14}
//         className="w-full h-full"
//         whenCreated={(map) => {
//           mapRef.current = map;
//         }}
//       >
//         <TileLayer
//           attribution="© OpenStreetMap contributors"
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* 🚧 COMPLAINT MARKERS */}
//         {complaints.map((c, index) => (
//           <Marker
//             key={index}
//             position={[c.latitude, c.longitude]}
//             icon={getStatusIcon(c.status)}
//           >
//             <Popup>
//               <div className="text-sm space-y-2">
//                 <p>
//                   <b>Status:</b>{' '}
//                   <span className="uppercase">{c.status}</span>
//                 </p>

//                 {getImageToShow(c) ? (
//                   <img
//                     src={`http://localhost:8080/uploads/${getImageToShow(
//                       c
//                     )}`}
//                     alt="Road Complaint"
//                     className="w-48 h-32 object-cover rounded-lg border"
//                   />
//                 ) : (
//                   <p className="text-xs text-gray-500">
//                     No image available
//                   </p>
//                 )}

//                 <p className="font-mono text-xs">
//                   {c.latitude.toFixed(6)},{' '}
//                   {c.longitude.toFixed(6)}
//                 </p>
//               </div>
//             </Popup>
//           </Marker>
//         ))}
//       </MapContainer>

//       {/* 🧭 STATUS LEGEND */}
//       <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg text-sm z-[2000]">
//         <p>🔴 Pending</p>
//         <p>🟠 In Progress</p>
//         <p>🟢 Resolved</p>
//       </div>
//     </div>
//   );
// };

// export default RoadMapPage;
