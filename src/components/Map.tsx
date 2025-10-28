"use client"

import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet"
import { useState, useEffect } from "react"
import L from "leaflet"

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

const createPlaneIcon = (rotation: number, color: string) => {
  return L.divIcon({
    html: `
      <div style="
        transform: rotate(${rotation}deg);
        font-size: 24px;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
        transition: transform 0.05s linear;
      ">✈️</div>
    `,
    className: "",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

const createAirportIcon = (color: string) => {
  return L.divIcon({
    html: `
      <div style="
        width: 20px;
        height: 20px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    className: "",
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  })
}

function AnimatedPlane({ route }: { route: any }) {
  const [planePosition, setPlanePosition] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPlanePosition((prev) => (prev + 0.005) % 1)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const lat = route.path[0][0] + (route.path[1][0] - route.path[0][0]) * planePosition
  const lng = route.path[0][1] + (route.path[1][1] - route.path[0][1]) * planePosition

  const angle =
    Math.atan2(route.path[1][1] - route.path[0][1], route.path[1][0] - route.path[0][0]) * (180 / Math.PI) + 90

  return (
    <Marker position={[lat, lng]} icon={createPlaneIcon(angle, route.color)}>
      <Popup>
        <div className="text-sm">
          <div className="font-bold text-purple-700">{route.name}</div>
          <div className="text-xs text-gray-600 mt-1">
            {route.from} → {route.to}
          </div>
          <div className="text-xs text-gray-500 mt-1">Progress: {Math.round(planePosition * 100)}%</div>
        </div>
      </Popup>
    </Marker>
  )
}

export default function MapView() {
  const [center] = useState<[number, number]>([20.5937, 78.9629]) // India center

  const flightRoutes = [
    {
      name: "AI-101",
      path: [
        [19.076, 72.8777], // Mumbai
        [28.5665, 77.1031], // Delhi
      ] as [number, number][],
      color: "#8b5cf6",
      from: "Mumbai (BOM)",
      to: "Delhi (DEL)",
    },
    {
      name: "SG-202",
      path: [
        [13.0827, 80.2707], // Chennai
        [12.9716, 77.5946], // Bangalore
      ] as [number, number][],
      color: "#ec4899",
      from: "Chennai (MAA)",
      to: "Bangalore (BLR)",
    },
    {
      name: "UK-303",
      path: [
        [28.5665, 77.1031], // Delhi
        [22.3072, 73.1812], // Vadodara
      ] as [number, number][],
      color: "#3b82f6",
      from: "Delhi (DEL)",
      to: "Vadodara (BDQ)",
    },
    {
      name: "6E-404",
      path: [
        [19.076, 72.8777], // Mumbai
        [12.9716, 77.5946], // Bangalore
      ] as [number, number][],
      color: "#10b981",
      from: "Mumbai (BOM)",
      to: "Bangalore (BLR)",
    },
    {
      name: "AI-505",
      path: [
        [22.3072, 73.1812], // Vadodara
        [26.8467, 80.9462], // Lucknow
      ] as [number, number][],
      color: "#f59e0b",
      from: "Vadodara (BDQ)",
      to: "Lucknow (LKO)",
    },
  ]

  const airports = Array.from(
    new Map(
      flightRoutes.flatMap((route) => [
        [route.from, { pos: route.path[0], label: route.from, color: route.color }],
        [route.to, { pos: route.path[route.path.length - 1], label: route.to, color: route.color }],
      ]),
    ).values(),
  )

  return (
    <div className="h-[70vh] rounded-xl overflow-hidden shadow-xl">
      <MapContainer
        center={center}
        zoom={5}
        scrollWheelZoom={true}
        zoomControl={true}
        doubleClickZoom={true}
        dragging={true}
        touchZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {flightRoutes.map((route, idx) => (
          <Polyline
            key={`route-${idx}`}
            positions={route.path}
            pathOptions={{
              color: route.color,
              weight: 3,
              opacity: 0.7,
              dashArray: "10, 10",
            }}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-bold" style={{ color: route.color }}>
                  {route.name}
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {route.from} → {route.to}
                </div>
              </div>
            </Popup>
          </Polyline>
        ))}

        {flightRoutes.map((route, idx) => (
          <AnimatedPlane key={`plane-${idx}`} route={route} />
        ))}

        {airports.map((airport, idx) => (
          <Marker key={`airport-${idx}`} position={airport.pos} icon={createAirportIcon(airport.color)}>
            <Popup>
              <div className="text-sm">
                <div className="font-bold text-purple-700">{airport.label}</div>
                <div className="text-xs text-gray-500 mt-1">Airport</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
