// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const textarea = document.getElementById('messageTextarea');
    const charCountElement = document.getElementById('charCount');
    const charCounter = document.querySelector('.char-counter');
    
    // Límite máximo de caracteres
    const maxChars = 250;
    
    // Inicializar contador
    updateCharCounter();
    
    // Evento para actualizar contador en tiempo real
    textarea.addEventListener('input', function() {
        updateCharCounter();
        applyVisualFeedback();
    });
    
    // Función para actualizar el contador de caracteres
    function updateCharCounter() {
        const currentLength = textarea.value.length;
        charCountElement.textContent = currentLength;
        
        // Si alcanzamos el límite, truncamos el texto
        if (currentLength > maxChars) {
            textarea.value = textarea.value.substring(0, maxChars);
            charCountElement.textContent = maxChars;
        }
    }
    
    // Función para aplicar la retroalimentación visual
    function applyVisualFeedback() {
        const currentLength = textarea.value.length;
        
        // Eliminar clases anteriores
        textarea.classList.remove('warning', 'limit-reached');
        charCounter.classList.remove('warning', 'limit-reached');
        
        // Aplicar clases según el estado
        if (currentLength === maxChars) {
            // Límite alcanzado
            textarea.classList.add('limit-reached');
            charCounter.classList.add('limit-reached');
        } else if (currentLength >= 200) {
            // Cerca del límite (advertencia)
            textarea.classList.add('warning');
            charCounter.classList.add('warning');
        }
    }
    
    // Prevenir pegado de texto que exceda el límite
    textarea.addEventListener('paste', function(e) {
        // Permitir que se pegue el texto primero
        setTimeout(() => {
            const currentLength = textarea.value.length;
            
            // Si excede el límite, truncar
            if (currentLength > maxChars) {
                textarea.value = textarea.value.substring(0, maxChars);
                updateCharCounter();
                applyVisualFeedback();
                
                // Mostrar notificación breve
                showNotification('Texto truncado al límite máximo de caracteres');
            }
            
            updateCharCounter();
            applyVisualFeedback();
        }, 10);
    });
    
    // Función para mostrar notificaciones
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #e74c3c;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        // Agregar estilos de animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Eliminar notificación después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Ejemplo de texto para probar
    const sampleText = "Este es un ejemplo de texto para demostrar el funcionamiento del contador de caracteres. Puedes borrar este texto y comenzar a escribir tu propio mensaje. Recuerda que el límite máximo es de 250 caracteres.";
    
    // Opcional: precargar el área de texto con un ejemplo
    // Para habilitar esta función, descomenta la siguiente línea:
    // textarea.value = sampleText;
    // updateCharCounter();
    // applyVisualFeedback();
    
    // Mostrar información inicial
    console.log('Proyecto 12 cargado correctamente');
    console.log('Contador de caracteres en tiempo real activado');
    console.log(`Límite máximo: ${maxChars} caracteres`);
});