// Archivo principal - se ejecuta cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicación iniciada');
    
    // Elementos del DOM
    const loadDataBtn = document.getElementById('loadDataBtn');
    const userList = document.getElementById('userList');
    const weatherInfo = document.getElementById('weatherInfo');

    // Cargar datos locales al iniciar
    loadLocalData();

    // Event Listeners
    loadDataBtn.addEventListener('click', loadExternalData);

    // Funciones principales
    async function loadLocalData() {
        try {
            const localData = await Utils.loadLocalJSON('js/data/datos.json');
            if (localData) {
                displayUsers(localData.usuarios);
                Utils.showNotification('Datos locales cargados', 'success');
            }
        } catch (error) {
            console.error('Error cargando datos locales:', error);
        }
    }

    async function loadExternalData() {
        // Mostrar loading
        loadDataBtn.textContent = 'Cargando...';
        loadDataBtn.disabled = true;

        try {
            // Cargar usuarios aleatorios
            const randomUsers = await API.getRandomUsers(3);
            if (randomUsers.length > 0) {
                displayRandomUsers(randomUsers);
            }

            // Cargar clima (puedes cambiar la ciudad)
            const weather = await API.getWeather('Madrid');
            if (weather) {
                displayWeather(weather);
            }

            Utils.showNotification('Datos externos cargados', 'success');
        } catch (error) {
            console.error('Error:', error);
        } finally {
            // Restaurar botón
            loadDataBtn.textContent = 'Cargar Datos';
            loadDataBtn.disabled = false;
        }
    }

    function displayUsers(users) {
        userList.innerHTML = '<h2>Usuarios Locales</h2>';
        
        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'user-card';
            userCard.innerHTML = `
                <h3>${user.nombre}</h3>
                <p>Email: ${user.email}</p>
                <p>Ciudad: ${user.ciudad}</p>
            `;
            userList.appendChild(userCard);
        });
    }

    function displayRandomUsers(users) {
        const randomUsersSection = document.createElement('div');
        randomUsersSection.innerHTML = '<h2>Usuarios Aleatorios</h2>';
        
        users.forEach(user => {
            const userCard = document.createElement('div');
            userCard.className = 'user-card';
            userCard.innerHTML = `
                <h3>${user.name.first} ${user.name.last}</h3>
                <p>Email: ${user.email}</p>
                <p>País: ${user.location.country}</p>
                <img src="${user.picture.thumbnail}" alt="Avatar">
            `;
            randomUsersSection.appendChild(userCard);
        });

        userList.appendChild(randomUsersSection);
    }

    function displayWeather(weatherData) {
        weatherInfo.innerHTML = `
            <div class="weather-info">
                <h2>Clima en ${weatherData.name}</h2>
                <p>Temperatura: ${Math.round(weatherData.main.temp)}°C</p>
                <p>Descripción: ${weatherData.weather[0].description}</p>
                <p>Humedad: ${weatherData.main.humidity}%</p>
            </div>
        `;
    }

    // Ejemplo de uso de otras utilidades
    console.log('Email válido:', Utils.isValidEmail('test@ejemplo.com'));
});

