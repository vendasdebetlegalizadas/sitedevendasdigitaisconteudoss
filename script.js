// Galeria de Imagens - Múltiplos Ângulos do Produto
const images = [
    'Img]/logosite.png',
    'Img]/As_Melhores_Estrategias_no_Igaming.png'
];

let currentImageIndex = 0;

function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    } else if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }
    
    updateGallery();
}

function goToImage(index) {
    currentImageIndex = index;
    updateGallery();
}

function updateGallery() {
    const img = document.getElementById('gallery-img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    img.src = images[currentImageIndex];
    img.classList.remove('active');
    
    setTimeout(() => {
        img.classList.add('active');
    }, 50);
    
    thumbnails.forEach((thumbnail, index) => {
        if (index === currentImageIndex) {
            thumbnail.classList.add('active');
        } else {
            thumbnail.classList.remove('active');
        }
    });
}

// Auto-play da galeria
setInterval(() => {
    changeImage(1);
}, 5000);

// Contador Regressivo
function startCountdown() {
    let hours = 23;
    let minutes = 59;
    let seconds = 59;
    
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    // Atualizar imediatamente
    countdownElement.textContent = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    setInterval(() => {
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    // Reiniciar quando chegar a zero
                    hours = 23;
                    minutes = 59;
                    seconds = 59;
                }
            }
        }
        
        countdownElement.textContent = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

// Notificações de Compra Falsas - Mínimo 10 Clientes
const fakeCustomers = [
    { name: 'Roberto', city: 'São Paulo', time: 'há 2 minutos' },
    { name: 'Ana', city: 'Rio de Janeiro', time: 'há 5 minutos' },
    { name: 'Carlos', city: 'Belo Horizonte', time: 'há 8 minutos' },
    { name: 'Mariana', city: 'Curitiba', time: 'há 12 minutos' },
    { name: 'Pedro', city: 'Porto Alegre', time: 'há 15 minutos' },
    { name: 'Juliana', city: 'Brasília', time: 'há 18 minutos' },
    { name: 'Lucas', city: 'Salvador', time: 'há 22 minutos' },
    { name: 'Fernanda', city: 'Recife', time: 'há 25 minutos' },
    { name: 'Rafael', city: 'Fortaleza', time: 'há 30 minutos' },
    { name: 'Patricia', city: 'Manaus', time: 'há 35 minutos' },
    { name: 'Gustavo', city: 'Belém', time: 'há 40 minutos' },
    { name: 'Camila', city: 'Goiânia', time: 'há 45 minutos' },
    { name: 'João', city: 'Campinas', time: 'há 48 minutos' },
    { name: 'Beatriz', city: 'São Luís', time: 'há 53 minutos' },
    { name: 'Sérgio', city: 'Natal', time: 'há 55 minutos' },
    { name: 'Larissa', city: 'Maceió', time: 'há 1 hora' },
    { name: 'Marcelo', city: 'João Pessoa', time: 'há 1 hora e 5 minutos' },
    { name: 'Tatiane', city: 'Campo Grande', time: 'há 1 hora e 12 minutos' },
    { name: 'Vinícius', city: 'São Bernardo', time: 'há 1 hora e 19 minutos' },
    { name: 'Priscila', city: 'Uberlândia', time: 'há 1 hora e 23 minutos' },
    { name: 'André', city: 'Sorocaba', time: 'há 1 hora e 28 minutos' },
    { name: 'Isabela', city: 'Joinville', time: 'há 1 hora e 31 minutos' },
    { name: 'Eduardo', city: 'Florianópolis', time: 'há 1 hora e 34 minutos' },
    { name: 'Vanessa', city: 'Niterói', time: 'há 1 hora e 39 minutos' },
    { name: 'Thiago', city: 'Osasco', time: 'há 1 hora e 45 minutos' },
    { name: 'Sandra', city: 'Cuiabá', time: 'há 1 hora e 47 minutos' },
    { name: 'Bruno', city: 'Aracaju', time: 'há 2 horas' },
    { name: 'Daniela', city: 'Campo Grande', time: 'há 2 horas e 3 minutos' },
    { name: 'Henrique', city: 'Ribeirão Preto', time: 'há 2 horas e 10 minutos' },
    { name: 'Letícia', city: 'Blumenau', time: 'há 2 horas e 17 minutos' },
    { name: 'Alex', city: 'Franca', time: 'há 2 horas e 21 minutos' },
    { name: 'Sofia', city: 'Londrina', time: 'há 2 horas e 26 minutos' },
    { name: 'Vitor', city: 'Guarulhos', time: 'há 2 horas e 32 minutos' },
    { name: 'Gabriela', city: 'Piracicaba', time: 'há 2 horas e 37 minutos' },
    { name: 'Leandro', city: 'Jundiaí', time: 'há 2 horas e 43 minutos' },
    { name: 'Natália', city: 'Caxias do Sul', time: 'há 2 horas e 48 minutos' },
    { name: 'Ricardo', city: 'Vitória', time: 'há 2 horas e 53 minutos' },
    { name: 'Elaine', city: 'Maringá', time: 'há 2 horas e 56 minutos' },
    { name: 'Murilo', city: 'Bauru', time: 'há 3 horas' },
    { name: 'Tatiana', city: 'Contagem', time: 'há 3 horas e 4 minutos' },
    { name: 'Felipe', city: 'Anápolis', time: 'há 3 horas e 10 minutos' },
    { name: 'Joana', city: 'Canoas', time: 'há 3 horas e 16 minutos' },
    { name: 'Luciana', city: 'Aparecida de Goiânia', time: 'há 3 horas e 19 minutos' },
    { name: 'Matheus', city: 'São José dos Campos', time: 'há 3 horas e 23 minutos' },
    { name: 'Rogério', city: 'Feira de Santana', time: 'há 3 horas e 26 minutos' },
    { name: 'Pâmela', city: 'Santos', time: 'há 3 horas e 30 minutos' },
    { name: 'Claudia', city: 'Vila Velha', time: 'há 3 horas e 34 minutos' },
    { name: 'Raul', city: 'Macapá', time: 'há 3 horas e 39 minutos' },
    { name: 'César', city: 'Ponta Grossa', time: 'há 3 horas e 41 minutos' },
    { name: 'Débora', city: 'Rio Branco', time: 'há 3 horas e 45 minutos' },
    { name: 'Mônica', city: 'Uberaba', time: 'há 3 horas e 50 minutos' },
    { name: 'Wagner', city: 'Petrolina', time: 'há 3 horas e 53 minutos' },
    { name: 'Cintia', city: 'Paulista', time: 'há 3 horas e 56 minutos' },
    { name: 'Edson', city: 'Boa Vista', time: 'há 4 horas' }
];

function createNotification(customer) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    const avatar = customer.name.charAt(0).toUpperCase();
    
    notification.innerHTML = `
        <div class="notification-avatar">${avatar}</div>
        <div class="notification-content">
            <div class="notification-name">${customer.name} de ${customer.city}</div>
            <div class="notification-action">acabou de adquirir a oferta!</div>
            <div class="notification-time">${customer.time}</div>
        </div>
    `;
    
    const container = document.getElementById('notifications');
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function showRandomNotification() {
    const randomCustomer = fakeCustomers[Math.floor(Math.random() * fakeCustomers.length)];
    createNotification(randomCustomer);
}

// Mostrar notificações a cada intervalo
function startNotifications() {
    // Mostrar primeira notificação após 3 segundos
    setTimeout(() => {
        showRandomNotification();
    }, 3000);
    
    // Mostrar novas notificações a cada 8-15 segundos
    setInterval(() => {
        showRandomNotification();
    }, Math.random() * 7000 + 8000);
}

// Função de Compra
function handlePurchase() {
    window.location.href = 'https://pay.cakto.com.br/q2vc79q_630398';
}

// Contadores Dinâmicos - Mais Persuasivos
function startActivityCounters() {
    // Contador de visualizações - varia dinamicamente
    const viewersElement = document.getElementById('viewers-count');
    const salesElement = document.getElementById('sales-count');
    
    if (viewersElement) {
        let current = parseInt(viewersElement.textContent) || 127;
        
        setInterval(() => {
            const variation = Math.floor(Math.random() * 8) - 3; // -3 a +5
            current = Math.max(110, current + variation);
            current = Math.min(200, current); // Limita até 200
            viewersElement.textContent = current;
            
            // Efeito de animação
            viewersElement.style.transform = 'scale(1.1)';
            setTimeout(() => {
                viewersElement.style.transform = 'scale(1)';
            }, 300);
        }, 4000);
    }
    
    if (salesElement) {
        let salesCount = parseInt(salesElement.textContent) || 48;
        
        setInterval(() => {
            if (Math.random() > 0.75) { // 25% de chance de incrementar
                salesCount++;
                salesElement.textContent = salesCount;
                
                // Efeito de animação
                salesElement.style.color = '#10b981';
                setTimeout(() => {
                    salesElement.style.color = '';
                }, 500);
            }
        }, 12000);
    }
    
    // Atualiza o número de pessoas visualizando na seção de estoque
    const stockViewersElement = document.getElementById('stock-viewers');
    if (stockViewersElement) {
        setInterval(() => {
            const minViewers = 7;
            const maxViewers = 15;
            const currentViewers = Math.floor(Math.random() * (maxViewers - minViewers + 1)) + minViewers;
            stockViewersElement.textContent = `${currentViewers} pessoas estão vendo esta página agora!`;
            
            // Efeito de animação
            stockViewersElement.style.transform = 'scale(1.05)';
            setTimeout(() => {
                stockViewersElement.style.transform = 'scale(1)';
            }, 300);
        }, 5000);
    }
}

// Barra de Progresso Animada
function animateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    const soldCount = document.getElementById('sold-count');
    const remaining = document.getElementById('remaining');
    
    if (progressFill && soldCount && remaining) {
        let currentSold = 347;
        let currentRemaining = 53;
        
        // Função para atualizar todos os elementos
        function updateAll() {
            soldCount.textContent = currentSold;
            remaining.textContent = currentRemaining;
            
            const progress = (currentSold / 400) * 100;
            progressFill.style.width = progress + '%';
        }
        
        // Simular vendas ocasionais
        setInterval(() => {
            if (Math.random() > 0.85 && currentRemaining > 0) { // 15% chance a cada intervalo
                currentSold++;
                currentRemaining--;
                updateAll();
            }
        }, 12000);
    }
}

// Timer de Horas Restantes (sincronizado com o countdown)
function startTimer() {
    const timerHours = document.getElementById('timer-hours');
    if (!timerHours) return;
    
    let hours = 23;
    
    // Atualizar imediatamente
    timerHours.textContent = hours;
    
    // Calcular horas do countdown
    const updateFromCountdown = () => {
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            const timeString = countdownElement.textContent;
            const parts = timeString.split(':');
            if (parts.length === 3) {
                hours = parseInt(parts[0]);
                timerHours.textContent = hours;
            }
        }
    };
    
    // Atualizar a cada minuto sincronizado com o countdown
    setInterval(() => {
        updateFromCountdown();
    }, 60000); // A cada minuto
    
    // Atualizar imediatamente
    updateFromCountdown();
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Fechar todos os outros
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle o item atual
            item.classList.toggle('active', !isActive);
        });
    });
}

// Scroll Suave
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animação ao Scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Adicionar animação aos cards
    document.querySelectorAll('.feature-card, .testimonial-card, .faq-item').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    startNotifications();
    startActivityCounters();
    animateProgressBar();
    startTimer();
    initSmoothScroll();
    initScrollAnimations();
    
    // Mostrar primeira imagem
    const galleryImg = document.getElementById('gallery-img');
    if (galleryImg) {
        galleryImg.src = images[0];
    }
});

