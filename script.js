// ========================================
// FUNCIONALIDAD PRINCIPAL DEL SITIO
// ========================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sitio web educativo cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initNavbarDemo();
    initFormDemo();
    initJavaScriptDemo();
    initSmoothScrolling();
    initAnimations();
});

// ========================================
// FUNCIONALIDAD DE LA NAVBAR DEMO
// ========================================
function initNavbarDemo() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        // Evento click para el menú hamburguesa
        hamburger.addEventListener('click', function() {
            // Alternar clase activa para mostrar/ocultar menú
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');
            
            console.log('📱 Menú hamburguesa activado');
        });
        
        // Agregar estilos dinámicos para el menú móvil
        const style = document.createElement('style');
        style.textContent = `
            @media screen and (max-width: 768px) {
                .nav-links {
                    position: fixed;
                    right: 0;
                    height: 50vh;
                    top: 0;
                    background-color: #343a40;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 50%;
                    transform: translateX(100%);
                    transition: transform 0.5s ease-in;
                    z-index: 1000;
                    padding-top: 60px;
                }
                
                .nav-active {
                    transform: translateX(0%);
                }
                
                .hamburger.toggle span:nth-child(1) {
                    transform: rotate(-45deg) translate(-5px, 6px);
                }
                
                .hamburger.toggle span:nth-child(2) {
                    opacity: 0;
                }
                
                .hamburger.toggle span:nth-child(3) {
                    transform: rotate(45deg) translate(-5px, -6px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ========================================
// FUNCIONALIDAD DEL FORMULARIO DEMO
// ========================================
function initFormDemo() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Evento de envío del formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío real
            
            // Obtener valores del formulario
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Validación básica
            if (name && email && message) {
                // Mostrar mensaje de éxito
                showFormSuccess(name);
                
                // Limpiar formulario
                contactForm.reset();
                
                console.log('📧 Formulario enviado:', { name, email, message });
            } else {
                showFormError('Por favor, completa todos los campos.');
            }
        });
        
        // Validación en tiempo real
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

// Función para mostrar mensaje de éxito
function showFormSuccess(name) {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-message success';
    successMessage.innerHTML = `
        <p>✅ ¡Gracias ${name}! Tu mensaje ha sido enviado correctamente.</p>
    `;
    
    // Agregar estilos
    successMessage.style.cssText = `
        background: #d4edda;
        color: #155724;
        padding: 1rem;
        border-radius: 5px;
        margin-top: 1rem;
        border: 1px solid #c3e6cb;
        animation: fadeInUp 0.5s ease;
    `;
    
    const form = document.getElementById('contactForm');
    form.appendChild(successMessage);
    
    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// Función para mostrar mensaje de error
function showFormError(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-message error';
    errorMessage.innerHTML = `<p>❌ ${message}</p>`;
    
    errorMessage.style.cssText = `
        background: #f8d7da;
        color: #721c24;
        padding: 1rem;
        border-radius: 5px;
        margin-top: 1rem;
        border: 1px solid #f5c6cb;
        animation: fadeInUp 0.5s ease;
    `;
    
    const form = document.getElementById('contactForm');
    form.appendChild(errorMessage);
    
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

// Función para validar campos individuales
function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    
    // Remover mensajes de error previos
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    let isValid = true;
    let errorMessage = '';
    
    // Validaciones específicas
    if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Por favor, ingresa un email válido.';
        }
    }
    
    // Mostrar error si es necesario
    if (!isValid) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = errorMessage;
        errorDiv.style.cssText = `
            color: #dc3545;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#dc3545';
    } else {
        field.style.borderColor = '#28a745';
    }
}

// ========================================
// FUNCIONALIDAD DE JAVASCRIPT DEMO
// ========================================
function initJavaScriptDemo() {
    // Variables para almacenar referencias a elementos
    const colorBtn = document.getElementById('colorBtn');
    const textBtn = document.getElementById('textBtn');
    const demoBox = document.getElementById('demoBox');
    const counter = document.getElementById('counter');
    
    // Verificar que los elementos existen
    if (!colorBtn || !textBtn || !demoBox || !counter) {
        console.warn('⚠️ Algunos elementos de la demo de JavaScript no se encontraron');
        return;
    }
    
    // Variable para contar clicks
    let clickCount = 0;
    
    // Array de colores para alternar
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#a8e6cf', '#ff8b94'];
    let currentColorIndex = 0;
    
    // Array de textos para alternar
    const texts = [
        '¡Excelente! 🎉', 
        '¡Genial! ⭐', 
        '¡Fantástico! 🚀', 
        '¡Increíble! 💫',
        '¡Perfecto! ✨',
        '¡Asombroso! 🌟',
        '¡Brillante! 💎'
    ];
    
    // Función para cambiar color
    function changeColor() {
        const newColor = colors[currentColorIndex];
        demoBox.style.backgroundColor = newColor;
        demoBox.style.transform = 'scale(1.05)';
        
        // Resetear escala después de la animación
        setTimeout(() => {
            demoBox.style.transform = 'scale(1)';
        }, 200);
        
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        updateCounter();
        
        console.log(`🎨 Color cambiado a: ${newColor}`);
    }
    
    // Función para cambiar texto
    function changeText() {
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        
        // Animación de cambio de texto
        demoBox.style.opacity = '0.5';
        demoBox.style.transform = 'rotateY(90deg)';
        
        setTimeout(() => {
            demoBox.textContent = randomText;
            demoBox.style.opacity = '1';
            demoBox.style.transform = 'rotateY(0deg)';
        }, 150);
        
        updateCounter();
        
        console.log(`📝 Texto cambiado a: ${randomText}`);
    }
    
    // Función para actualizar contador
    function updateCounter() {
        clickCount++;
        counter.textContent = clickCount;
        
        // Animación del contador
        counter.style.transform = 'scale(1.3)';
        counter.style.color = '#007bff';
        
        setTimeout(() => {
            counter.style.transform = 'scale(1)';
        }, 200);
        
        // Cambiar color del contador cada 10 clicks
        if (clickCount % 10 === 0) {
            counter.style.color = '#28a745';
            showAchievement(clickCount);
        }
    }
    
    // Función para mostrar logros
    function showAchievement(count) {
        const achievement = document.createElement('div');
        achievement.textContent = `🏆 ¡${count} clicks! ¡Sigue así!`;
        achievement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 1rem;
            border-radius: 10px;
            z-index: 1000;
            animation: slideInRight 0.5s ease;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        `;
        
        document.body.appendChild(achievement);
        
        setTimeout(() => {
            achievement.remove();
        }, 3000);
    }
    
    // Event listeners - escuchan eventos del usuario
    colorBtn.addEventListener('click', changeColor);
    textBtn.addEventListener('click', changeText);
    
    // Agregar efectos de hover a los botones
    [colorBtn, textBtn].forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    console.log('⚡ Demo de JavaScript inicializada correctamente');
}

// ========================================
// NAVEGACIÓN SUAVE
// ========================================
function initSmoothScrolling() {
    // Navegación desplegable mejorada
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            
            // En móviles, manejar el dropdown con click
            if (window.innerWidth <= 768) {
                const dropdown = this.parentElement;
                const menu = dropdown.querySelector('.dropdown-menu');
                const arrow = this.querySelector('.arrow');
                
                // Cerrar otros dropdowns
                document.querySelectorAll('.nav-dropdown').forEach(item => {
                    if (item !== dropdown) {
                        item.classList.remove('active');
                        const otherArrow = item.querySelector('.arrow');
                        if (otherArrow) otherArrow.style.transform = 'rotate(0deg)';
                    }
                });
                
                // Toggle el dropdown actual
                dropdown.classList.toggle('active');
                
                if (dropdown.classList.contains('active')) {
                    menu.style.maxHeight = '300px';
                    arrow.style.transform = 'rotate(180deg)';
                } else {
                    menu.style.maxHeight = '0';
                    arrow.style.transform = 'rotate(0deg)';
                }
            }
        });
    });

    // Agregar navegación suave a todos los enlaces internos
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Solo prevenir default si no es un dropdown toggle
            if (!this.classList.contains('dropdown-toggle')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 100; // Offset para navbar fija
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Destacar sección activa
                    highlightActiveSection(targetSection);
                    
                    // Cerrar dropdowns en móvil después de navegar
                    if (window.innerWidth <= 768) {
                        document.querySelectorAll('.nav-dropdown').forEach(item => {
                            item.classList.remove('active');
                            const menu = item.querySelector('.dropdown-menu');
                            const arrow = item.querySelector('.arrow');
                            if (menu) menu.style.maxHeight = '0';
                            if (arrow) arrow.style.transform = 'rotate(0deg)';
                        });
                    }
                    
                    console.log(`🔗 Navegando a: ${targetId}`);
                }
            }
        });
    });
    
    // Cerrar dropdowns al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-dropdown')) {
            document.querySelectorAll('.nav-dropdown').forEach(item => {
                item.classList.remove('active');
                const menu = item.querySelector('.dropdown-menu');
                const arrow = item.querySelector('.arrow');
                if (menu) menu.style.maxHeight = '0';
                if (arrow) arrow.style.transform = 'rotate(0deg)';
            });
        }
    });
    
    // Manejar cambios de tamaño de ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // Resetear dropdowns en desktop
            document.querySelectorAll('.nav-dropdown').forEach(item => {
                item.classList.remove('active');
                const menu = item.querySelector('.dropdown-menu');
                const arrow = item.querySelector('.arrow');
                if (menu) menu.style.maxHeight = '';
                if (arrow) arrow.style.transform = '';
            });
        }
    });
}

// Función para destacar sección activa
function highlightActiveSection(section) {
    // Remover highlight previo
    const prevHighlight = document.querySelector('.section-highlight');
    if (prevHighlight) {
        prevHighlight.classList.remove('section-highlight');
    }
    
    // Agregar highlight a la nueva sección
    section.classList.add('section-highlight');
    
    // Agregar estilos para el highlight
    if (!document.querySelector('#highlight-styles')) {
        const style = document.createElement('style');
        style.id = 'highlight-styles';
        style.textContent = `
            .section-highlight {
                box-shadow: 0 0 20px rgba(102, 126, 234, 0.5) !important;
                transform: scale(1.02) !important;
                transition: all 0.3s ease !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remover highlight después de 2 segundos
    setTimeout(() => {
        section.classList.remove('section-highlight');
    }, 2000);
}

// ========================================
// ANIMACIONES Y EFECTOS
// ========================================
function initAnimations() {
    // Observador de intersección para animaciones al scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Agregar clase de animación
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        // Configurar estado inicial
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        observer.observe(section);
    });

    // JavaScript Moderno - Funcionalidades
    const fetchBtn = document.getElementById('fetchBtn');
    const asyncBtn = document.getElementById('asyncBtn');
    const destructureBtn = document.getElementById('destructureBtn');
    const modernOutput = document.getElementById('modernOutput');

    if (fetchBtn) {
        fetchBtn.addEventListener('click', async () => {
            modernOutput.innerHTML = '<p>🔄 Realizando petición con Fetch API...</p>';
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
                const data = await response.json();
                modernOutput.innerHTML = `
                    <h4>✅ Datos obtenidos con Fetch API:</h4>
                    <p><strong>Título:</strong> ${data.title}</p>
                    <p><strong>Contenido:</strong> ${data.body.substring(0, 100)}...</p>
                `;
            } catch (error) {
                modernOutput.innerHTML = `<p>❌ Error: ${error.message}</p>`;
            }
        });
    }

    if (asyncBtn) {
        asyncBtn.addEventListener('click', async () => {
            modernOutput.innerHTML = '<p>⏳ Simulando operación asíncrona...</p>';
            
            const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
            
            await delay(1000);
            modernOutput.innerHTML += '<p>⏳ Paso 1 completado...</p>';
            
            await delay(1000);
            modernOutput.innerHTML += '<p>⏳ Paso 2 completado...</p>';
            
            await delay(1000);
            modernOutput.innerHTML += '<p>✅ ¡Operación asíncrona completada con async/await!</p>';
        });
    }

    if (destructureBtn) {
        destructureBtn.addEventListener('click', () => {
            const usuario = {
                nombre: 'María García',
                edad: 28,
                email: 'maria@email.com',
                direccion: {
                    ciudad: 'Madrid',
                    pais: 'España'
                }
            };
            
            const { nombre, edad, direccion: { ciudad } } = usuario;
            const numeros = [1, 2, 3, 4, 5];
            const [primero, segundo, ...resto] = numeros;
            
            modernOutput.innerHTML = `
                <h4>🔍 Destructuring en acción:</h4>
                <p><strong>Objeto:</strong> nombre = "${nombre}", edad = ${edad}, ciudad = "${ciudad}"</p>
                <p><strong>Array:</strong> primero = ${primero}, segundo = ${segundo}, resto = [${resto.join(', ')}]</p>
            `;
        });
    }

    // Array Methods Modernos
    const mapBtn = document.getElementById('mapBtn');
    const filterBtn = document.getElementById('filterBtn');
    const reduceBtn = document.getElementById('reduceBtn');
    const arrayOutput = document.getElementById('arrayOutput');
    const originalArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    if (mapBtn) {
        mapBtn.addEventListener('click', () => {
            const doubled = originalArray.map(num => num * 2);
            arrayOutput.innerHTML = `
                <p>Datos originales: [${originalArray.join(', ')}]</p>
                <p><strong>Map (x2):</strong> [${doubled.join(', ')}]</p>
                <code>const doubled = array.map(num => num * 2);</code>
            `;
        });
    }

    if (filterBtn) {
        filterBtn.addEventListener('click', () => {
            const evens = originalArray.filter(num => num % 2 === 0);
            arrayOutput.innerHTML = `
                <p>Datos originales: [${originalArray.join(', ')}]</p>
                <p><strong>Filter (pares):</strong> [${evens.join(', ')}]</p>
                <code>const evens = array.filter(num => num % 2 === 0);</code>
            `;
        });
    }

    if (reduceBtn) {
        reduceBtn.addEventListener('click', () => {
            const sum = originalArray.reduce((acc, num) => acc + num, 0);
            arrayOutput.innerHTML = `
                <p>Datos originales: [${originalArray.join(', ')}]</p>
                <p><strong>Reduce (suma):</strong> ${sum}</p>
                <code>const sum = array.reduce((acc, num) => acc + num, 0);</code>
            `;
        });
    }

    // Browser APIs
    const locationBtn = document.getElementById('locationBtn');
    const storageBtn = document.getElementById('storageBtn');
    const notificationBtn = document.getElementById('notificationBtn');
    const apiOutput = document.getElementById('apiOutput');

    if (locationBtn) {
        locationBtn.addEventListener('click', () => {
            if (navigator.geolocation) {
                apiOutput.innerHTML = '<p>🌍 Obteniendo ubicación...</p>';
                
                // Opciones para la geolocalización
                const options = {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                };
                
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude.toFixed(4);
                        const lon = position.coords.longitude.toFixed(4);
                        const accuracy = Math.round(position.coords.accuracy);
                        const timestamp = new Date(position.timestamp).toLocaleString();
                        
                        apiOutput.innerHTML = `
                            <h4>📍 Ubicación obtenida exitosamente:</h4>
                            <p><strong>Latitud:</strong> ${lat}°</p>
                            <p><strong>Longitud:</strong> ${lon}°</p>
                            <p><strong>Precisión:</strong> ±${accuracy} metros</p>
                            <p><strong>Timestamp:</strong> ${timestamp}</p>
                            <p><em>✅ La geolocalización está funcionando correctamente</em></p>
                        `;
                        
                        console.log('📍 Ubicación obtenida:', {
                            lat: position.coords.latitude,
                            lon: position.coords.longitude,
                            accuracy: position.coords.accuracy
                        });
                    },
                    (error) => {
                        let errorMessage = '';
                        let troubleshooting = '';
                        
                        switch(error.code) {
                            case error.PERMISSION_DENIED:
                                errorMessage = 'Permiso denegado por el usuario';
                                troubleshooting = 'Permite el acceso a la ubicación en tu navegador';
                                break;
                            case error.POSITION_UNAVAILABLE:
                                errorMessage = 'Información de ubicación no disponible';
                                troubleshooting = 'Verifica tu conexión GPS/WiFi';
                                break;
                            case error.TIMEOUT:
                                errorMessage = 'Tiempo de espera agotado';
                                troubleshooting = 'Intenta nuevamente en un momento';
                                break;
                            default:
                                errorMessage = 'Error desconocido';
                                troubleshooting = 'Verifica que tu navegador soporte geolocalización';
                                break;
                        }
                        
                        apiOutput.innerHTML = `
                            <h4>❌ Error de Geolocalización:</h4>
                            <p><strong>Código:</strong> ${error.code}</p>
                            <p><strong>Mensaje:</strong> ${errorMessage}</p>
                            <p><strong>Solución:</strong> ${troubleshooting}</p>
                            <div style="background: #fff3cd; padding: 10px; border-radius: 5px; margin-top: 10px;">
                                <p><strong>💡 Nota importante:</strong></p>
                                <p>• La geolocalización requiere HTTPS en producción</p>
                                <p>• En localhost funciona con HTTP</p>
                                <p>• Asegúrate de permitir el acceso cuando el navegador lo solicite</p>
                            </div>
                        `;
                        
                        console.error('❌ Error de geolocalización:', error);
                    },
                    options
                );
            } else {
                apiOutput.innerHTML = `
                    <h4>❌ Geolocation no soportada</h4>
                    <p>Tu navegador no soporta la API de Geolocalización</p>
                    <p><strong>Navegadores compatibles:</strong> Chrome, Firefox, Safari, Edge</p>
                `;
            }
        });
    }

    if (storageBtn) {
        storageBtn.addEventListener('click', () => {
            const userData = {
                nombre: 'Usuario Demo',
                preferencias: ['JavaScript', 'CSS', 'HTML'],
                ultimaVisita: new Date().toLocaleString()
            };
            
            localStorage.setItem('demoData', JSON.stringify(userData));
            const saved = JSON.parse(localStorage.getItem('demoData'));
            
            apiOutput.innerHTML = `
                <h4>💾 Local Storage Demo:</h4>
                <p><strong>Datos guardados:</strong></p>
                <p>Nombre: ${saved.nombre}</p>
                <p>Preferencias: ${saved.preferencias.join(', ')}</p>
                <p>Última visita: ${saved.ultimaVisita}</p>
            `;
        });
    }

    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            if ('Notification' in window) {
                if (Notification.permission === 'granted') {
                    new Notification('¡Hola!', {
                        body: 'Esta es una notificación de prueba desde la API del navegador',
                        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🔔</text></svg>'
                    });
                    apiOutput.innerHTML = '<p>🔔 ¡Notificación enviada!</p>';
                } else if (Notification.permission !== 'denied') {
                    Notification.requestPermission().then(permission => {
                        if (permission === 'granted') {
                            new Notification('¡Permisos concedidos!', {
                                body: 'Ahora puedes recibir notificaciones'
                            });
                            apiOutput.innerHTML = '<p>✅ Permisos concedidos. Haz click de nuevo para enviar notificación.</p>';
                        }
                    });
                }
            } else {
                apiOutput.innerHTML = '<p>❌ Notificaciones no soportadas</p>';
            }
        });
    }

    // Canvas Demo
    const canvas = document.getElementById('demoCanvas');
    const drawBtn = document.getElementById('drawBtn');
    const clearBtn = document.getElementById('clearBtn');

    if (canvas && drawBtn && clearBtn) {
        const ctx = canvas.getContext('2d');
        
        drawBtn.addEventListener('click', () => {
            // Limpiar canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Dibujar formas
            ctx.fillStyle = '#007bff';
            ctx.fillRect(50, 50, 100, 80);
            
            ctx.fillStyle = '#28a745';
            ctx.beginPath();
            ctx.arc(300, 90, 40, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.strokeStyle = '#dc3545';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(200, 50);
            ctx.lineTo(250, 130);
            ctx.lineTo(150, 130);
            ctx.closePath();
            ctx.stroke();
            
            // Texto
            ctx.fillStyle = '#6c757d';
            ctx.font = '16px Arial';
            ctx.fillText('Canvas API Demo', 150, 180);
        });
        
        clearBtn.addEventListener('click', () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        });
    }

    // Performance Demo
    const measureBtn = document.getElementById('measureBtn');
    const optimizeBtn = document.getElementById('optimizeBtn');
    const performanceOutput = document.getElementById('performanceOutput');

    if (measureBtn) {
        measureBtn.addEventListener('click', () => {
            const navigation = performance.getEntriesByType('navigation')[0];
            const paint = performance.getEntriesByType('paint');
            
            let output = '<h4>📊 Métricas de Performance:</h4>';
            output += `<p><strong>DOM Content Loaded:</strong> ${Math.round(navigation.domContentLoadedEventEnd)}ms</p>`;
            output += `<p><strong>Load Complete:</strong> ${Math.round(navigation.loadEventEnd)}ms</p>`;
            
            paint.forEach(entry => {
                output += `<p><strong>${entry.name}:</strong> ${Math.round(entry.startTime)}ms</p>`;
            });
            
            const memoryInfo = performance.memory;
            if (memoryInfo) {
                output += `<p><strong>Memoria usada:</strong> ${Math.round(memoryInfo.usedJSHeapSize / 1024 / 1024)}MB</p>`;
            }
            
            performanceOutput.innerHTML = output;
        });
    }

    if (optimizeBtn) {
        optimizeBtn.addEventListener('click', () => {
            performanceOutput.innerHTML = '<p>🚀 Simulando optimizaciones...</p>';
            
            setTimeout(() => {
                performanceOutput.innerHTML += `
                    <h4>✅ Optimizaciones aplicadas:</h4>
                    <p>• Imágenes comprimidas (-40% tamaño)</p>
                    <p>• CSS minificado (-25% tamaño)</p>
                    <p>• JavaScript optimizado (-30% tamaño)</p>
                    <p>• Lazy loading implementado</p>
                    <p>• Cache del navegador configurado</p>
                `;
            }, 1500);
        });
    }

    // Lazy Loading Demo
    const lazyImages = document.querySelectorAll('.lazy-image');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Agregar indicador de carga
                img.style.background = 'linear-gradient(45deg, #f0f0f0, #e0e0e0)';
                img.style.backgroundSize = '20px 20px';
                img.style.animation = 'loading-animation 1s infinite';
                
                // Crear elemento de texto de carga
                const loadingText = document.createElement('div');
                loadingText.textContent = 'Cargando...';
                loadingText.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    color: #666;
                    font-size: 14px;
                    pointer-events: none;
                `;
                
                // Posicionar el contenedor padre
                const container = img.parentElement;
                if (container.style.position !== 'relative') {
                    container.style.position = 'relative';
                }
                container.appendChild(loadingText);
                
                // Manejar carga exitosa
                img.onload = function() {
                    img.classList.add('loaded');
                    img.style.background = '';
                    img.style.animation = '';
                    if (loadingText.parentElement) {
                        loadingText.remove();
                    }
                    console.log(`✅ Imagen cargada: ${img.alt}`);
                };
                
                // Manejar error de carga
                img.onerror = function() {
                    img.style.background = '#ffebee';
                    img.style.animation = '';
                    loadingText.textContent = '❌ Error al cargar';
                    loadingText.style.color = '#d32f2f';
                    console.error(`❌ Error cargando imagen: ${img.alt}`);
                    
                    // Intentar cargar una imagen alternativa después de 2 segundos
                    setTimeout(() => {
                        const randomId = Math.floor(Math.random() * 1000);
                        img.src = `https://picsum.photos/300/200?random=${randomId}`;
                        loadingText.textContent = 'Reintentando...';
                        loadingText.style.color = '#ff9800';
                    }, 2000);
                };
                
                // Iniciar la carga
                img.src = img.dataset.src;
                imageObserver.unobserve(img);
            }
        });
    }, { threshold: 0.1, rootMargin: '50px' });

    // Agregar estilos de animación de carga
    const style = document.createElement('style');
    style.textContent = `
        @keyframes loading-animation {
            0% { background-position: 0% 0%; }
            100% { background-position: 100% 100%; }
        }
    `;
    document.head.appendChild(style);

    lazyImages.forEach((img, index) => {
         // Agregar número de imagen para debugging
         img.setAttribute('data-image-number', index + 1);
         imageObserver.observe(img);
         console.log(`🔍 Observando imagen ${index + 1}: ${img.dataset.src}`);
     });

    // DevTools Demo
    const consoleBtn = document.getElementById('consoleBtn');
    const debugBtn = document.getElementById('debugBtn');
    const profileBtn = document.getElementById('profileBtn');
    const devtoolsOutput = document.getElementById('devtoolsOutput');

    if (consoleBtn) {
        consoleBtn.addEventListener('click', () => {
            console.log('🔍 Console.log Demo');
            console.warn('⚠️ Esto es un warning');
            console.error('❌ Esto es un error de prueba');
            console.table([{nombre: 'Juan', edad: 25}, {nombre: 'Ana', edad: 30}]);
            console.group('📁 Grupo de logs');
            console.log('Log dentro del grupo');
            console.groupEnd();
            
            devtoolsOutput.innerHTML = '<p>✅ Revisa la consola del navegador (F12) para ver los logs</p>';
        });
    }

    if (debugBtn) {
        debugBtn.addEventListener('click', () => {
            devtoolsOutput.innerHTML = '<p>🐛 Punto de interrupción activado. Revisa las DevTools.</p>';
            debugger; // Punto de interrupción
            devtoolsOutput.innerHTML += '<p>✅ Ejecución continuada después del debugger</p>';
        });
    }

    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            console.time('Performance Test');
            
            // Simular operación costosa
            let result = 0;
            for (let i = 0; i < 1000000; i++) {
                result += Math.random();
            }
            
            console.timeEnd('Performance Test');
            devtoolsOutput.innerHTML = `
                <p>⏱️ Test de performance completado</p>
                <p>Resultado: ${result.toFixed(2)}</p>
                <p>Revisa la consola para ver el tiempo de ejecución</p>
            `;
        });
    }

    // Git Commands Simulator
    const gitBtns = document.querySelectorAll('.git-btn');
    const gitOutput = document.getElementById('gitOutput');

    gitBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const command = btn.dataset.command;
            const timestamp = new Date().toLocaleTimeString();
            
            let output = '';
            switch (command) {
                case 'init':
                    output = `[${timestamp}] $ git init\nInicializado repositorio Git vacío en /proyecto/.git/`;
                    break;
                case 'add':
                    output = `[${timestamp}] $ git add .\nArchivos agregados al staging area`;
                    break;
                case 'commit':
                    output = `[${timestamp}] $ git commit -m "Commit inicial"\n[main abc123] Commit inicial\n 3 files changed, 150 insertions(+)`;
                    break;
                case 'push':
                    output = `[${timestamp}] $ git push origin main\nEnumerating objects: 5, done.\nCounting objects: 100% (5/5), done.\nTo github.com:usuario/proyecto.git\n   abc123..def456  main -> main`;
                    break;
            }
            
            if (gitOutput) {
                gitOutput.innerHTML += output + '\n\n';
                gitOutput.scrollTop = gitOutput.scrollHeight;
            }
        });
    });

    // SASS Theme Toggle
    const sassToggle = document.getElementById('sassToggle');
    if (sassToggle) {
        sassToggle.addEventListener('click', function() {
            const sassDemo = document.querySelector('.sass-demo');
            sassDemo.classList.toggle('dark-theme');
            
            if (sassDemo.classList.contains('dark-theme')) {
                this.textContent = 'Tema Claro';
            } else {
                this.textContent = 'Cambiar Tema SASS';
            }
        });
    }

    // Testing and Debugging Functionality
    
    // Error Generation
    const errorBtn = document.getElementById('errorBtn');
    if (errorBtn) {
        errorBtn.addEventListener('click', function() {
            console.error('🚨 Error simulado: Variable no definida');
            console.error(new Error('Este es un error de ejemplo'));
            
            const output = document.getElementById('debugOutput');
            output.innerHTML = '<p style="color: #dc3545;">❌ Error generado - Revisa la consola (F12)</p>';
        });
    }
    
    // Warning Generation
    const warningBtn = document.getElementById('warningBtn');
    if (warningBtn) {
        warningBtn.addEventListener('click', function() {
            console.warn('⚠️ Warning simulado: Función deprecada');
            console.warn('Esta función será removida en la próxima versión');
            
            const output = document.getElementById('debugOutput');
            output.innerHTML = '<p style="color: #ffc107;">⚠️ Warning generado - Revisa la consola (F12)</p>';
        });
    }
    
    // Network Test
    const networkBtn = document.getElementById('networkBtn');
    if (networkBtn) {
        networkBtn.addEventListener('click', function() {
            console.log('🌐 Iniciando test de red...');
            
            // Simular request
            fetch('https://jsonplaceholder.typicode.com/posts/1')
                .then(response => {
                    console.log('✅ Response status:', response.status);
                    console.log('📊 Response headers:', response.headers);
                    return response.json();
                })
                .then(data => {
                    console.log('📦 Data received:', data);
                    const output = document.getElementById('debugOutput');
                    output.innerHTML = '<p style="color: #28a745;">✅ Network test exitoso - Revisa la pestaña Network en DevTools</p>';
                })
                .catch(error => {
                    console.error('❌ Network error:', error);
                    const output = document.getElementById('debugOutput');
                    output.innerHTML = '<p style="color: #dc3545;">❌ Network test falló - Revisa la consola</p>';
                });
        });
    }
    
    // Memory Test
    const memoryBtn = document.getElementById('memoryBtn');
    if (memoryBtn) {
        memoryBtn.addEventListener('click', function() {
            console.log('🧠 Iniciando test de memoria...');
            
            if (performance.memory) {
                const memory = performance.memory;
                console.log('📊 Memoria usada:', (memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB');
                console.log('📊 Memoria total:', (memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB');
                console.log('📊 Límite de memoria:', (memory.jsHeapSizeLimit / 1048576).toFixed(2) + ' MB');
                
                const output = document.getElementById('debugOutput');
                output.innerHTML = `
                    <p style="color: #17a2b8;">🧠 Información de memoria:</p>
                    <p>Usada: ${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB</p>
                    <p>Total: ${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB</p>
                    <p>Límite: ${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB</p>
                `;
            } else {
                console.log('❌ API de memoria no disponible en este navegador');
                const output = document.getElementById('debugOutput');
                output.innerHTML = '<p style="color: #ffc107;">⚠️ API de memoria no disponible en este navegador</p>';
            }
        });
    }
    
    // Unit Testing Simulator
    const runTestsBtn = document.getElementById('runTestsBtn');
    if (runTestsBtn) {
        runTestsBtn.addEventListener('click', function() {
            const testResults = document.getElementById('testResults');
            testResults.innerHTML = '<p>🧪 Ejecutando tests...</p>';
            
            setTimeout(() => {
                const tests = [
                    { name: 'suma(2, 3) === 5', passed: true },
                    { name: 'dividir(10, 2) === 5', passed: true },
                    { name: 'dividir(10, 0) throws error', passed: true },
                    { name: 'fetchUserData returns object', passed: true },
                    { name: 'validateEmail("test@email.com")', passed: true },
                    { name: 'formatDate handles invalid input', passed: false }
                ];
                
                let output = '<h4>📊 Resultados de Tests:</h4>';
                let passed = 0;
                let failed = 0;
                
                tests.forEach(test => {
                    if (test.passed) {
                        output += `<p class="test-passed">✅ ${test.name}</p>`;
                        passed++;
                    } else {
                        output += `<p class="test-failed">❌ ${test.name}</p>`;
                        failed++;
                    }
                });
                
                output += `<hr><p><strong>Total: ${tests.length} tests, ${passed} passed, ${failed} failed</strong></p>`;
                testResults.innerHTML = output;
            }, 1500);
        });
    }
    
    // Test Coverage
    const testCoverageBtn = document.getElementById('testCoverageBtn');
    if (testCoverageBtn) {
        testCoverageBtn.addEventListener('click', function() {
            const testResults = document.getElementById('testResults');
            testResults.innerHTML = `
                <h4>📈 Code Coverage Report:</h4>
                <p><strong>Statements:</strong> 85.7% (120/140)</p>
                <p><strong>Branches:</strong> 78.3% (47/60)</p>
                <p><strong>Functions:</strong> 92.1% (35/38)</p>
                <p><strong>Lines:</strong> 84.2% (112/133)</p>
                <hr>
                <p style="color: #28a745;">✅ Coverage threshold met (80%)</p>
            `;
        });
    }
    
    // Code Quality Checker
    const lintBtn = document.getElementById('lintBtn');
    if (lintBtn) {
        lintBtn.addEventListener('click', function() {
            const code = document.getElementById('codeInput').value;
            const lintResults = document.getElementById('lintResults');
            
            if (!code.trim()) {
                lintResults.innerHTML = '<p style="color: #ffc107;">⚠️ Por favor, escribe código para analizar</p>';
                return;
            }
            
            lintResults.innerHTML = '<p>🔍 Analizando código...</p>';
            
            setTimeout(() => {
                let results = '<h4>🔍 Análisis de Calidad de Código:</h4>';
                
                // Simular análisis
                const issues = [];
                
                if (!code.includes(';')) {
                    issues.push({ type: 'warning', message: 'Falta punto y coma al final de la declaración' });
                }
                
                if (code.includes('var ')) {
                    issues.push({ type: 'warning', message: 'Usar "let" o "const" en lugar de "var"' });
                }
                
                if (!code.includes('function') && !code.includes('=>')) {
                    issues.push({ type: 'error', message: 'No se detectó ninguna función' });
                }
                
                if (code.length < 10) {
                    issues.push({ type: 'warning', message: 'Código muy corto para análisis completo' });
                }
                
                if (issues.length === 0) {
                    results += '<p class="lint-success">✅ ¡Código sin problemas detectados!</p>';
                } else {
                    issues.forEach(issue => {
                        if (issue.type === 'error') {
                            results += `<p class="lint-error">❌ Error: ${issue.message}</p>`;
                        } else {
                            results += `<p class="lint-warning">⚠️ Warning: ${issue.message}</p>`;
                        }
                    });
                }
                
                results += `<hr><p><strong>Análisis completado: ${issues.length} problemas encontrados</strong></p>`;
                lintResults.innerHTML = results;
            }, 1000);
        });
    }

    // CSS Variables Theme Toggle
    const themeButtons = document.querySelectorAll('.theme-btn');
    const variableCard = document.getElementById('variableCard');

    if (themeButtons.length > 0 && variableCard) {
        themeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const theme = button.getAttribute('data-theme');
                
                // Remover clases de tema anteriores
                variableCard.classList.remove('theme-blue', 'theme-green', 'theme-purple');
                
                // Agregar nueva clase de tema
                variableCard.classList.add(`theme-${theme}`);
                
                // Feedback visual
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
                
                console.log(`🎨 Tema cambiado a: ${theme}`);
            });
        });
    }

    // Accessible buttons demo
    const accessibleBtns = document.querySelectorAll('.accessible-btn');
    accessibleBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            btn.textContent = `¡Activado ${index + 1}!`;
            setTimeout(() => {
                btn.textContent = `Botón ${index + 1}`;
            }, 1500);
        });
        
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
    
    // Agregar estilos de animación
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .animate-in {
            animation: fadeInUp 0.6s ease-out;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
        
        .pulse {
            animation: pulse 2s infinite;
        }
    `;
    document.head.appendChild(animationStyles);
    
    console.log('🎬 Animaciones inicializadas');
}

// ========================================
// UTILIDADES ADICIONALES
// ========================================

// Función para mostrar información del navegador
function showBrowserInfo() {
    const info = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        cookieEnabled: navigator.cookieEnabled,
        onLine: navigator.onLine
    };
    
    console.log('🌐 Información del navegador:', info);
    return info;
}

// Función para detectar el tamaño de pantalla
function detectScreenSize() {
    const width = window.innerWidth;
    let deviceType;
    
    if (width < 480) {
        deviceType = 'móvil';
    } else if (width < 768) {
        deviceType = 'tablet';
    } else {
        deviceType = 'escritorio';
    }
    
    console.log(`📱 Dispositivo detectado: ${deviceType} (${width}px)`);
    return deviceType;
}

// Detectar cambios en el tamaño de ventana
window.addEventListener('resize', function() {
    detectScreenSize();
});

// Mostrar información inicial
showBrowserInfo();
detectScreenSize();

// ========================================
// MANEJO DE ERRORES
// ========================================
window.addEventListener('error', function(e) {
    console.error('❌ Error en el sitio:', e.error);
});

// Mensaje de bienvenida en la consola
console.log(`
🎓 ¡Bienvenido al sitio educativo de Frontend!

📚 Este sitio incluye ejemplos de:
   • HTML semántico
   • CSS moderno (Flexbox, Grid, Responsive)
   • JavaScript interactivo
   • Mejores prácticas de desarrollo

🔧 Abre las herramientas de desarrollador para explorar el código
💡 Todos los ejemplos están documentados y son funcionales

¡Feliz aprendizaje! 🚀
`);

// Exportar funciones para uso global (opcional)
window.SitioEducativo = {
    showBrowserInfo,
    detectScreenSize,
    highlightActiveSection
};