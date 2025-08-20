let map, markerMap = {};

function initMap(proprietati, coordonate) {
  map = L.map('map').setView([45.0, 25.0], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  updateMap(proprietati, coordonate);
}

function updateMap(proprietati, coordonate) {
  Object.values(markerMap).forEach(m => map.removeLayer(m));
  markerMap = {};

  const coords = [];

  proprietati.forEach(p => {
    const adresa = `${p.oras}, ${p.strada}, Nr. ${p.numar}`;
    const loc = coordonate[adresa];
    if (loc) {
      const marker = L.marker([loc.lat, loc.lng])
        .addTo(map)
        .bindPopup(`<strong>${adresa}</strong><br>${p["descriere lucrare"]}`);
      markerMap[adresa] = marker;
      coords.push([loc.lat, loc.lng]);
    }
  });

  if (coords.length > 0) {
    const bounds = L.latLngBounds(coords);
    map.fitBounds(bounds);
  }
}