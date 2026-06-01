document.addEventListener("DOMContentLoaded", function () {
    const map = L.map("map", {
        zoomControl: true,
        scrollWheelZoom: false
    }).setView([25.2721252, 55.2988815], 16);

    // Premium Light Theme
    L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
            attribution: "&copy; OpenStreetMap &copy; CARTO",
            subdomains: "abcd",
            maxZoom: 20
        }
    ).addTo(map);

    // Custom Marker
    const marker = L.marker([25.2721252, 55.2988815]).addTo(map);

    marker.bindPopup(`
        <div style="text-align:center; min-width:180px;">
            <strong style="font-size:16px;">ZIVA GOLD</strong><br>
            Deira, Dubai, UAE
        </div>
    `);
});