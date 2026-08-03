const result = document.getElementById("result");

// URLs de la API
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Tiempo de validez de la caché (1 hora)
const CACHE_TIME = 60 * 60 * 1000;

document
    .getElementById("search")
    .addEventListener("click", handleSearch);

/**
 * Función principal que coordina el flujo de la aplicación.
 */
async function handleSearch() {

    const city = document
        .getElementById("city")
        .value
        .trim();

    if (!city) {
        showError("Ingrese una ciudad.");
        return;
    }

    try {

        // Buscar primero en la caché
        const cache = getCache(city);

        if (cache) {

            renderWeather(
                cache.location,
                cache.weather
            );

            return;

        }

        // Si no existe caché, consultar la API
        const location = await getCoordinates(city);

        const weather = await getWeather(
            location.latitude,
            location.longitude
        );

        // Guardar en caché
        saveCache(city, location, weather);

        renderWeather(location, weather);

    } catch (error) {

        showError(error.message);

    }

}

/**
 * Obtiene las coordenadas de una ciudad.
 * @param {string} city
 * @returns {Promise<Object>}
 */
async function getCoordinates(city) {

    const response = await fetch(
        `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=es&format=json`
    );

    if (!response.ok) {
        throw new Error("Error consultando la API de geocodificación.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ciudad no encontrada.");
    }

    return data.results[0];

}

/**
 * Obtiene el clima actual utilizando coordenadas.
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<Object>}
 */
async function getWeather(latitude, longitude) {

    const response = await fetch(
        `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    if (!response.ok) {
        throw new Error("Error consultando la API del clima.");
    }

    const data = await response.json();

    return data.current_weather;

}

/**
 * Muestra el clima en pantalla.
 * @param {Object} location
 * @param {Object} weather
 */
function renderWeather(location, weather) {

    result.innerHTML = `
        <h3>${location.name}</h3>
        <p><strong>País:</strong> ${location.country}</p>
        <p><strong>Temperatura:</strong> ${weather.temperature} °C</p>
        <p><strong>Velocidad del viento:</strong> ${weather.windspeed} km/h</p>
        <p><strong>Código meteorológico:</strong> ${weather.weathercode}</p>
    `;

}


/**
 * Muestra un mensaje de error.
 * @param {string} message
 */
function showError(message) {

    result.innerHTML = `
        <p style="color:red;">
            ${message}
        </p>`
    

}

/**
 * Obtiene los datos almacenados en caché si aún son válidos.
 *
 * @param {string} city
 * @returns {{location: Object, weather: Object}|null}
 */
function getCache(city) {

    const cache = localStorage.getItem(city.toLowerCase());

    if (!cache) {
        return null;
    }

    const parsed = JSON.parse(cache);

    const isValid =
        Date.now() - parsed.timestamp < CACHE_TIME;

    if (!isValid) {
        localStorage.removeItem(city.toLowerCase());
        return null;
    }

    console.log("Datos obtenidos desde la caché.");

    return parsed.data;
}


/**
 * Guarda la información del clima en localStorage.
 *
 * @param {string} city
 * @param {Object} location
 * @param {Object} weather
 */
function saveCache(city, location, weather) {

    const cache = {
        timestamp: Date.now(),
        data: {
            location,
            weather
        }
    };

    localStorage.setItem(
        city.toLowerCase(),
        JSON.stringify(cache)
    );

}


/**
 * Elimina toda la información almacenada en caché.
 */
function clearCache() {
    localStorage.clear();
}