// Leaflet mapa
const centerLat = 44.8055;
const centerLng = 20.4765;
const map = L.map("moja-mapa").setView([centerLat, centerLng], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  maxZoom: 19,
}).addTo(map);
L.marker([centerLat, centerLng]).addTo(map).bindPopup("Овде смо!").openPopup();
