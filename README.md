# 🌤️ Weather App - Open-Meteo

Una aplicación web desarrollada con **HTML, CSS y JavaScript** que permite consultar el clima actual de cualquier ciudad utilizando las APIs de **Open-Meteo**.

La aplicación obtiene primero las coordenadas de la ciudad mediante la **Geocoding API** y posteriormente consulta la **Weather Forecast API** para mostrar información meteorológica en tiempo real.

---

# 📸 Vista previa

> Agrega aquí una captura de pantalla de tu aplicación.

![Captura de la aplicación](./screenshots/weather-app.png)

---

# ✨ Características

* 🔍 Búsqueda del clima por nombre de ciudad.
* 🌎 Obtención automática de coordenadas mediante la Geocoding API.
* 🌤️ Consulta del clima actual utilizando la Weather Forecast API.
* 🌡️ Visualización de:

  * Ciudad
  * País
  * Temperatura
  * Velocidad del viento
  * Código meteorológico
* ⚠️ Validación de entradas.
* ❌ Manejo de errores cuando la ciudad no existe o la API no responde.
* 💾 Sistema de caché utilizando **localStorage** para evitar consultas repetidas.

---

# 🛠️ Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API
* LocalStorage
* Open-Meteo Geocoding API
* Open-Meteo Weather Forecast API

---

# 📁 Estructura del proyecto

```text
weather-app/
│
├── index.html
├── app.js
├── README.md
└── screenshots/
    └── weather-app.png
```

---

# 🚀 Cómo ejecutar el proyecto

1. Clona este repositorio.

```bash
git clone https://github.com/TU-USUARIO/weather-app.git
```

2. Ingresa al proyecto.

```bash
cd weather-app
```

3. Abre el archivo `index.html` en tu navegador.

No es necesario instalar dependencias ni utilizar un servidor, ya que la aplicación utiliza únicamente HTML, CSS y JavaScript.

---

# 🔄 Flujo de funcionamiento

La aplicación sigue el siguiente proceso:

1. El usuario ingresa el nombre de una ciudad.
2. Se consulta la **Geocoding API** para obtener la latitud y longitud.
3. Se verifica si existen datos recientes almacenados en la caché.
4. Si no existe información válida, se consulta la **Weather Forecast API**.
5. Se muestran los datos del clima.
6. La información obtenida se almacena temporalmente en **localStorage** para futuras consultas.

---

# 🧠 Uso de Inteligencia Artificial

Durante el desarrollo del proyecto se utilizó inteligencia artificial como herramienta de apoyo para:

* Generar una primera versión del código.
* Refactorizar funciones y mejorar la organización del proyecto.
* Implementar el sistema de caché utilizando `localStorage`.
* Generar casos de prueba.
* Mejorar la documentación del proyecto.
* Proponer mejoras en el manejo de errores.

Todas las sugerencias fueron revisadas y contrastadas con la documentación oficial de Open-Meteo antes de ser implementadas.

---

# 🧪 Casos de prueba

Se realizaron pruebas para verificar el correcto funcionamiento de la aplicación, incluyendo:

* ✅ Ciudad válida.
* ✅ Ciudad inexistente.
* ✅ Entrada vacía.
* ✅ Error al consultar la API.
* ✅ Reutilización de datos almacenados en caché.

---

# 🔒 Seguridad

El proyecto utiliza la API pública de Open-Meteo, por lo que **no requiere claves de API**.

No se almacena información personal del usuario; únicamente se guardan temporalmente en `localStorage` los datos del clima consultados para optimizar el rendimiento.

---

# 🚀 Posibles mejoras

Algunas funcionalidades que podrían incorporarse en futuras versiones son:

* Mostrar iconos según el código meteorológico.
* Pronóstico para los próximos días.
* Geolocalización del usuario.
* Diseño responsive para dispositivos móviles.
* Cambio entre grados Celsius y Fahrenheit.
* Historial de búsquedas recientes.
* Soporte para múltiples idiomas.

---

# 📚 APIs utilizadas

* Open-Meteo Geocoding API
* Open-Meteo Weather Forecast API
