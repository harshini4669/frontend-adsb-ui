import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useState } from 'react'

export default function MapView() {
  const [center] = useState<[number, number]>([20.5937, 78.9629]) // India
  const [zoom] = useState(4)

  return (
    <div className="h-96 rounded-xl overflow-hidden border border-gray-200">
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[19.0760, 72.8777]}>
          <Popup>Mumbai area (demo)</Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

// import { useEffect, useState, type JSX } from "react";
// import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import { fetchFlights } from "../api";
// import type { Flight } from "../types";

// function colorByAlt(ft: number) {
//   if (ft >= 35000) return "red";
//   if (ft >= 20000) return "orange";
//   if (ft >= 10000) return "yellow";
//   return "green";
// }

// export default function Map(): JSX.Element {
//   const [flights, setFlights] = useState<Flight[]>([]);

//   useEffect(() => {
//     let mounted = true;
//     const load = async () => {
//       try {
//         const data = await fetchFlights();
//         if (mounted) setFlights(data || []);
//       } catch {
//         // ignore
//       }
//     };
//     load();
//     const id = setInterval(load, 5000);
//     return () => { mounted = false; clearInterval(id); };
//   }, []);

//   return (
//     <div className="h-full w-full">
//       <MapContainer center={[20.5937, 78.9629]} zoom={5} className="h-full w-full">
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='© OpenStreetMap contributors'
//         />
//         {flights.map((f, i) => (
//           <CircleMarker
//             key={`${f.callsign}-${i}`}
//             center={[f.lat, f.lon]}
//             radius={6}
//             pathOptions={{ color: colorByAlt(f.altitude) }}
//           >
//             <Popup>
//               <div className="text-sm">
//                 <div><b>{f.callsign || "Unknown"}</b></div>
//                 <div>Alt: {Math.round(f.altitude)} ft</div>
//                 {f.speed != null && <div>Spd: {Math.round(f.speed)} kt</div>}
//                 <div>Lat: {f.lat.toFixed(3)}, Lon: {f.lon.toFixed(3)}</div>
//               </div>
//             </Popup>
//           </CircleMarker>
//         ))}
//       </MapContainer>
//     </div>
//   );
// }
