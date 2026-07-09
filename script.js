// Create Map

var map = L.map('map').setView(
    [28.6139, 77.2090],
    12
);


// OpenStreetMap Layer

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap contributors'
    }
).addTo(map);


// Machine Data

var machines = [

    {
        id: "MAC-01",
        location: "Karol Bagh",
        status: "Active",
        date: "18-08-2025",
        lat: 28.6519,
        lng: 77.1909,
        image: "https://picsum.photos/300/200"
    },


    {
        id: "MAC-02",
        location: "Hauz Khas",
        status: "Maintenance",
        date: "18-08-2025",
        lat: 28.5494,
        lng: 77.2001,
        image: "https://picsum.photos/301/200"
    }


];


// Add Marker

machines.forEach(function(machine){


    var marker = L.marker(
        [machine.lat, machine.lng]
    ).addTo(map);



    // Stylish Popup

   marker.bindPopup(`

    <div class="machine-popup">

        <img src="${machine.image}">

        <div class="title">
            ⚙ ${machine.id}
        </div>


        <div class="info">

            📍 Location:
            <b>${machine.location}</b>
            <br>


            🔧 Status:
            <span class="status">
            ${machine.status}
            </span>

            <br>


            📅 Installed:
            ${machine.date}

            <br>


            🌐 Coordinates:
            <br>
            ${machine.lat},
            ${machine.lng}

        </div>


        <a class="button"
        href="https://vikas-nodered-flows.onrender.com/ui"
        target="_blank">

        📊 Live Monitoring

        </a>


    </div>

   `);


});