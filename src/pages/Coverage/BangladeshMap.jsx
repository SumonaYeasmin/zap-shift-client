import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// ✅ Fix default Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// 🔹 Small helper component to move map dynamically
const ChangeMapView = ({ coords }) => {
  const map = useMap();
  map.flyTo(coords, 13, {
    animate: true,
    duration: 2, // 2 second smooth animation
  });
  return null;
};

const BangladeshMap = ({ serviceCenters = [] }) => {
  const [position, setPosition] = useState([23.8103, 90.4125]); // Default: Dhaka
  const [search, setSearch] = useState("");

  // 🔹 Handle location search using OpenStreetMap (Nominatim API)
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
      );
      const data = await res.json();

      if (data && data.length > 0) {
        const { lat, lon } = data[0];
        setPosition([parseFloat(lat), parseFloat(lon)]);
      } else {
        alert("Location not found!");
      }
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  return (
    <div className="w-full h-[800px] flex flex-col gap-3">
      {/* 🔍 Search Box */}
      <form
        onSubmit={handleSearch}
        className="flex justify-center gap-2 items-center mb-2"
      >
        <input
          type="text"
          placeholder="Search any location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-2/3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200"
        >
          Search
        </button>
      </form>

      {/* 🗺️ Map */}
      <div className="w-full h-[500px]">
        <MapContainer
          center={position}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <ChangeMapView coords={position} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          />

          {/* 🔹 Main marker for searched location */}
          <Marker position={position}>
            <Popup>
              <b>Location:</b> {search || "Dhaka, Bangladesh"}
            </Popup>
          </Marker>

          {/* 🔹 Service center markers */}
          {serviceCenters.map((center, index) => (
            <Marker
              key={index}
              position={[center.latitude, center.longitude]}
            >
              <Popup>
                <div className="min-w-[220px]">
                  <h3 className="text-lg font-bold text-blue-600 mb-1">
                    {center.city}, {center.district}
                  </h3>
                  <p className="text-sm">
                    <strong>Covered Areas:</strong>{" "}
                    {center.covered_area.join(", ")}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default BangladeshMap;
