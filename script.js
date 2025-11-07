// SOLUSI UNTUK ERROR ANDA:
// Bungkus semua kode di dalam event listener ini.
// Ini memastikan HTML sudah 100% dimuat sebelum JavaScript berjalan.
document.addEventListener('DOMContentLoaded', () => {

    // === 1. LOGIKA BOOKING CONTEXT (OPENCAGE) - SIMULASI ===
    const btnGeocode = document.getElementById('btnGeocode');
    const alamatInput = document.getElementById('alamatInput');
    const geocodeResult = document.getElementById('geocodeResult');
    const geocodeRequest = document.getElementById('geocodeRequest');
    const geocodeResponse = document.getElementById('geocodeResponse');

    btnGeocode.addEventListener('click', () => {
        const alamat = alamatInput.value;

        // Visualisasi Request (Simulasi)
        const requestUrl = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(alamat)}&key=YOUR_OPENCAGE_KEY`;
        geocodeRequest.textContent = `GET ${requestUrl}`;

        // Visualisasi Response (Simulasi Hardcoded)
        const simulasiResponse = {
            results: [{
                formatted: `${alamat}, Kota Bandung, Jawa Barat, Indonesia`,
                geometry: { lat: -6.89148, lng: 107.61066 }
            }],
            status: { code: 200, message: "OK" }
        };
        geocodeResponse.textContent = JSON.stringify(simulasiResponse, null, 2);

        // Tampilkan hasil UI dari data simulasi
        const hasil = simulasiResponse.results[0];
        geocodeResult.innerHTML = `
            <h3>Hasil Geocoding:</h3>
            <p><strong>Alamat Tervalidasi:</strong> ${hasil.formatted}</p>
            <p><strong>Koordinat Ditemukan:</strong> ${hasil.geometry.lat}, ${hasil.geometry.lng}</p>
        `;
        geocodeResult.style.display = 'block';
    });

    // === 2. LOGIKA ROUTING CONTEXT (MAPBOX) - SIMULASI ===
    const btnDirections = document.getElementById('btnDirections');
    const directionsResultDist = document.getElementById('directionsResultDist');
    const directionsResultTime = document.getElementById('directionsResultTime');
    const directionsRequest = document.getElementById('directionsRequest');
    const directionsResponse = document.getElementById('directionsResponse');

    btnDirections.addEventListener('click', () => {
        const hub = '107.618,-6.902'; // Gedung Sate
        const user = '107.610,-6.891'; // ITB

        // Visualisasi Request (Simulasi)
        const requestUrl = `https://api.mapbox.com/directions/v5/mapbox/driving/${hub};${user}?access_token=YOUR_MAPBOX_KEY`;
        directionsRequest.textContent = `GET ${requestUrl}`;

        // Visualisasi Response (Simulasi Hardcoded)
        const simulasiResponse = {
            routes: [{
                distance: 1800.5, // Jarak dalam meter
                duration: 350.2, // Durasi dalam detik
                geometry: "i~_iC...{wI"
            }],
            code: "Ok"
        };
        directionsResponse.textContent = JSON.stringify(simulasiResponse, null, 2);
        
        // Tampilkan hasil UI dari data simulasi
        const rute = simulasiResponse.routes[0];
        const jarakKm = (rute.distance / 1000).toFixed(1);
        const durasiMenit = (rute.duration / 60).toFixed(0);

        directionsResultDist.innerHTML = `<h3>Estimasi Jarak</h3><p>${jarakKm} km</p>`;
        directionsResultTime.innerHTML = `<h3>Estimasi Waktu Jemput</h3><p>${durasiMenit} menit</p>`;
        directionsResultDist.style.display = 'block';
        directionsResultTime.style.display = 'block';
    });

    // === 3. LOGIKA SHIPMENT CONTEXT (RAJAONGKIR) - SIMULASI ===
    const btnWaybill = document.getElementById('btnWaybill');
    const resiInput = document.getElementById('resiInput');
    const kurirSelect = document.getElementById('kurirSelect');
    const waybillResult = document.getElementById('waybillResult');
    const waybillRequest = document.getElementById('waybillRequest');
    const waybillResponse = document.getElementById('waybillResponse');

    btnWaybill.addEventListener('click', () => {
        const noResi = resiInput.value;
        const kurir = kurirSelect.value;

        // Visualisasi Request (Simulasi)
        waybillRequest.textContent = `
POST https://api.rajaongkir.com/starter/waybill
Headers: { 
  "key": "YOUR_RAJAONGKIR_SECRET_KEY",
  "Content-Type": "application/json"
}
Body: {
  "waybill": "${noResi}",
  "courier": "${kurir}"
}`;
        // Visualisasi Response (Simulasi Hardcoded)
        const simulasiResponse = {
            rajaongkir: {
                status: { code: 200, description: "OK" },
                result: {
                    summary: { status: "DELIVERED", receiver_name: "Andi (Simulasi)" },
                    manifest: [
                        { manifest_description: "Paket diterima oleh [Andi (Simulasi)]", manifest_date: "2025-10-28", manifest_time: "14:00" },
                        { manifest_description: "Paket dibawa oleh Satria [Kurir]", manifest_date: "2025-10-28", manifest_time: "09:00" },
                        { manifest_description: "Paket telah tiba di hub [Bandung]", manifest_date: "2025-10-27", manifest_time: "19:00" }
                    ]
                }
            }
        };
        waybillResponse.textContent = JSON.stringify(simulasiResponse, null, 2);

        // Tampilkan hasil UI dari data simulasi
        const hasil = simulasiResponse.rajaongkir.result;
        let riwayatHtml = '<ul>';
        for (const item of hasil.manifest) {
            riwayatHtml += `<li>[${item.manifest_date} ${item.manifest_time}] ${item.manifest_description}</li>`;
        }
        riwayatHtml += '</ul>';

        waybillResult.innerHTML = `
            <h3>Hasil Pelacakan (Simulasi)</h3>
            <p><strong>Status Terkini:</strong> ${hasil.summary.status}</p>
            <p><strong>Penerima:</strong> ${hasil.summary.receiver_name}</p>
            <h4>Riwayat Perjalanan:</h4>
            ${riwayatHtml}
        `;
        waybillResult.style.display = 'block';
    });
});