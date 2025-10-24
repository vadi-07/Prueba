// Utilidades generales
const Utils = {
    // Formatear fecha
    formatDate: (date) => {
        return new Date(date).toLocaleDateString('es-ES');
    },

    // Validar email
    isValidEmail: (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // Mostrar notificación
    showNotification: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px;
            border-radius: 5px;
            color: white;
            z-index: 1000;
            background: ${type === 'error' ? '#ff4757' : type === 'success' ? '#2ed573' : '#3742fa'};
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    // Cargar JSON local
    loadLocalJSON: async (path) => {
        try {
            const response = await fetch(path);
            if (!response.ok) throw new Error('Error cargando JSON');
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            Utils.showNotification('Error cargando datos', 'error');
        }
    }
};

