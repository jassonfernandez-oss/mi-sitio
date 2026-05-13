// crear mapa

var map = L.map('map').setView([-14.292460, -73.966296], 18);

// mapa base

var esri = L.tileLayer(
'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
{
    attribution: 'Tiles © Esri'
}).addTo(map);

// capa WMS

var catastro = L.tileLayer.wms(
"http://localhost:8080/geoserver/ATSPeru/wms?",
{
    layers: "ATS_Catastro_edificaciones_Cabana",
    format: "image/png",
    transparent: true
}).addTo(map);

// control capas

var overlays = {

    "Catastro Cabana": catastro
};

L.control.layers(null, overlays).addTo(map);

// escala

L.control.scale().addTo(map);

// leyenda automática desde GeoServer

var legend = L.control({position: 'bottomright'});

legend.onAdd = function(map){

    var div = L.DomUtil.create('div', 'legend');

    div.innerHTML += "<h4>Leyenda</h4>";

    div.innerHTML +=
        '<img src="http://localhost:8080/geoserver/ATSPeru/wms?' +
        'REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png' +
        '&LAYER=ATS_Catastro_edificaciones_Cabana">';

    return div;
};

legend.addTo(map);