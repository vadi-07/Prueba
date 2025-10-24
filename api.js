// Módulo para APIs externas
const API = {
    // Obtener clima de una ciudad (API pública)
    getWeather: async (city) => {
        try {
            // API gratuita de OpenWeather
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=tu_api_key&lang=es`
            );
            
            if (!response.ok) throw new Error('Ciudad no encontrada');
            return await response.json();
        } catch (error) {
            console.error('Error clima:', error);
            Utils.showNotification('Error obteniendo clima', 'error');
            return null;
        }
    },

    // Obtener usuarios aleatorios (API pública)
    getRandomUsers: async (count = 3) => {
        try {
            const response = await fetch(`https://randomuser.me/api/?results=${count}`);
            if (!response.ok) throw new Error('Error en API');
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error usuarios:', error);
            Utils.showNotification('Error cargando usuarios', 'error');
            return [];
        }
    }
};

