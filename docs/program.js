// Proyecto geovisor - Ingeniería de Software II
console.log('¡Proyecto geovisor cargado correctamente!');

// Variable global para el mapa
let mapa;

// Función para inicializar el mapa
function inicializarMapa() {
    // Coordenadas de la Universidad Distrital Francisco José de Caldas
    const universidadDistrital = [4.6281082414090156, -74.06590986442494];
    
    // Crear el mapa centrado en la universidad
    mapa = L.map('map').setView(universidadDistrital, 15);
    
    // Agregar capa de tiles (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(mapa);
    
    // Agregar marcador en la Universidad Distrital
    const marcadorUniversidad = L.marker(universidadDistrital).addTo(mapa);
    marcadorUniversidad.bindPopup('<b>Universidad Distrital Francisco José de Caldas</b>').openPopup();
    
    console.log('Mapa inicializado correctamente');
}

// Función para inicializar el proyecto
function inicializarProyecto() {
    console.log('Inicializando proyecto geovisor...');
    inicializarMapa();
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    inicializarProyecto();
});
