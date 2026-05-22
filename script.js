/* ==========================================================================
   STATE MANAGERS & CONTEXTS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initNavbar();
    initCanvas();
    initRouter();
    initScrollReveal();
    initMobileMenu();
});

/* ==========================================================================
   THEME SWITCHER (DARK / LIGHT)
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('preferred-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.remove('theme-dark');
        body.classList.add('theme-light');
    } else {
        body.classList.remove('theme-light');
        body.classList.add('theme-dark');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('theme-light')) {
            body.classList.remove('theme-light');
            body.classList.add('theme-dark');
            localStorage.setItem('preferred-theme', 'dark');
        } else {
            body.classList.remove('theme-dark');
            body.classList.add('theme-light');
            localStorage.setItem('preferred-theme', 'light');
        }
    });
}

/* ==========================================================================
   BILINGUAL ENGINE (ENGLISH / UZBEK)
   ========================================================================== */
function initLanguage() {
    const langBtns = document.querySelectorAll('.lang-btn');
    const body = document.body;
    
    // Check saved language
    const savedLang = localStorage.getItem('preferred-language') || 'en';
    setLanguage(savedLang);
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedLang = btn.getAttribute('data-lang');
            setLanguage(selectedLang);
        });
    });
    
    function setLanguage(lang) {
        body.classList.remove('lang-en', 'lang-uz', 'lang-ru');
        body.classList.add(`lang-${lang}`);
        
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        localStorage.setItem('preferred-language', lang);
        updateFormLanguage(lang);
    }
}

function updateFormLanguage(lang) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    if (!nameInput) return;
    
    if (lang === 'uz') {
        nameInput.placeholder = 'Nozimjon Nazirov';
        emailInput.placeholder = 'nozimjon@example.uz';
        subjectInput.placeholder = 'Logistikani optimallashtirish bo\'yicha so\'rov';
        messageInput.placeholder = 'Loyihangiz, marshrut cheklovlari yoki bo\'sh ish o\'rinlari haqida yozing...';
    } else if (lang === 'ru') {
        nameInput.placeholder = 'Нозимжон Назиров';
        emailInput.placeholder = 'nozimjon@example.ru';
        subjectInput.placeholder = 'Запрос на оптимизацию логистики';
        messageInput.placeholder = 'Опишите ваш проект, ограничения маршрута или вакансию...';
    } else {
        nameInput.placeholder = 'John Doe';
        emailInput.placeholder = 'john@example.com';
        subjectInput.placeholder = 'Logistics Optimization Inquiry';
        messageInput.placeholder = 'Describe your project, corridor constraints, or job opening details...';
    }
}

/* ==========================================================================
   NAVIGATION & MOBILE MENU
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const printBtn = document.getElementById('print-cv-btn');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.classList.remove('visible');
        }
    });

    // Print CV Button Trigger
    printBtn.addEventListener('click', () => {
        window.print();
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = mobileOverlay.querySelectorAll('.mobile-link');
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
    });
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.classList.remove('overflow-hidden');
        });
    });
}

/* ==========================================================================
   HIGH-PERFORMANCE INTERACTIVE CANVAS PARTICLE SYSTEM
   ========================================================================== */
function initCanvas() {
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas.getContext('2d');
    const body = document.body;
    
    let particles = [];
    let animationFrameId;
    let mouse = { x: null, y: null, radius: 150 };
    
    // Scale canvas to match window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        createParticles();
    }
    
    // Detect mouse hover movement
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.size = Math.random() * 2 + 1;
        }
        
        draw() {
            // Adapt node color dynamically to dark/light mode
            const isLight = body.classList.contains('theme-light');
            ctx.fillStyle = isLight 
                ? 'rgba(37, 99, 235, 0.45)'  /* Light mode: Blue nodes */
                : 'rgba(52, 211, 153, 0.5)';   /* Dark mode: Green nodes */
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        update() {
            // Boundary constraints
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
            
            // Mouse interaction (frictional gravity alignment)
            if (mouse.x !== null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    // Pull particles gently towards mouse
                    this.x += (dx / distance) * force * 0.5;
                    this.y += (dy / distance) * force * 0.5;
                }
            }
            
            this.x += this.vx;
            this.y += this.vy;
            this.draw();
        }
    }
    
    function createParticles() {
        particles = [];
        // Lower density on mobile for visual focus and page speed
        const densityMultiplier = window.innerWidth < 768 ? 40 : 110;
        const totalParticles = Math.floor((canvas.width * canvas.height) / 16000) * (densityMultiplier / 100);
        
        for (let i = 0; i < totalParticles; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            particles.push(new Particle(x, y));
        }
    }
    
    function connectParticles() {
        const isLight = body.classList.contains('theme-light');
        const maxDist = 135;
        
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < maxDist) {
                    // Alpha matches distance proximity
                    const alpha = (maxDist - dist) / maxDist * 0.12;
                    ctx.strokeStyle = isLight 
                        ? `rgba(37, 99, 235, ${alpha})`
                        : `rgba(99, 102, 241, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
        connectParticles();
        
        animationFrameId = requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
}

/* ==========================================================================
   DYNAMIC SPA ROUTER (SINGLE SECTION NAVIGATION)
   ========================================================================== */
function initRouter() {
    const sections = document.querySelectorAll('.main-content > section');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
    
    function navigate() {
        const hash = window.location.hash || '#hero';
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active-page');
        });
        
        // Show active section
        const activeSection = document.querySelector(hash);
        if (activeSection) {
            activeSection.classList.add('active-page');
            
            // Re-reveal scroll elements inside active section for a smooth visual entrance
            activeSection.classList.add('revealed');
            activeSection.querySelectorAll('.scroll-reveal').forEach(el => {
                el.classList.add('revealed');
            });
            
            // Special Case: Display Education under Experience page naturally
            if (hash === '#experience') {
                const eduSection = document.getElementById('education');
                if (eduSection) {
                    eduSection.classList.add('active-page');
                    eduSection.classList.add('revealed');
                    eduSection.querySelectorAll('.scroll-reveal').forEach(el => {
                        el.classList.add('revealed');
                    });
                }
            }
            
            // Trigger numerical skill bars animations if active page is skills
            if (hash === '#skills') {
                setTimeout(animateSkillsBars, 100);
            }
        }
        
        // Highlight active nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });
        
        // Reset scroll position to top instantly on page change
        window.scrollTo({ top: 0, behavior: 'instant' });
    }
    
    // Listen to hash shifts
    window.addEventListener('hashchange', navigate);
    
    // Execute on initial landing
    navigate();
}

/* ==========================================================================
   SCROLL REVEAL (FADE-IN ANIMATIONS)
   ========================================================================== */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Trigger numerical skill transitions if available
                if (entry.target.id === 'skills') {
                    animateSkillsBars();
                }
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });
    
    revealElements.forEach(el => observer.observe(el));
}

function animateSkillsBars() {
    const fills = document.querySelectorAll('.progress-fill');
    fills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = width;
        }, 100);
    });
}

/* ==========================================================================
   PORTFOLIO EXPANSION MODALS (BILINGUAL DETAILED DATA)
   ========================================================================== */
const projectData = {
    'route-opt': {
        en: {
            title: 'AI-Based Route Optimization System',
            category: 'AI & Supply Chain Optimization',
            desc: 'Developed a prototype dynamic routing agent designed to calculate optimal multimodal corridors across CIS, Central Asia, and Baltic ports. The system combines historic transport delays, dynamic customs queues, and live weather variables to select the safest and cheapest transport networks.',
            metrics: [
                'Successfully reduced shipment transit durations by average 22%',
                'Modeled dynamic fuel margins resulting in a 14% decrease in carbon overheads',
                'Simulated multi-vehicle loading variables using greedy optimization structures'
            ],
            tech: ['Python', 'Pandas', 'Dijkstra Routing', 'Dynamic Programming', 'Google Maps API']
        },
        uz: {
            title: 'AIga asoslangan Marshrutlarni Optimallashtirish Tizimi',
            category: 'AI va Ta\'minot Zanjirini Optimallashtirish',
            desc: 'MDH, Markaziy Osiyo va Boltiqbo\'yi portlari orqali multimodal tashish marshrutlarini hisoblaydigan dinamik routing algoritmi prototipi. Tizim eng xavfsiz va arzon transport tarmoqlarini tanlash uchun tarixiy kechikishlar, bojxonadagi navbatlar va ob-havo o\'zgaruvchilarini birlashtiradi.',
            metrics: [
                'Yuk tashish tranzit vaqtini o\'rtacha 22% ga qisqartirdi',
                'Yoqilg\'i sarfini va uglerod chiqindilarini 14% ga kamaytirdi',
                'Greedy optimallashtirish algoritmlari yordamida yuklash ko\'rsatkichlarini modellashtirdi'
            ],
            tech: ['Python', 'Pandas', 'Dijkstra algoritmi', 'Dinamik Dasturlash', 'Google Maps API']
        },
        ru: {
            title: 'Интеллектуальная система оптимизации маршрутов',
            category: 'ИИ и оптимизация цепочек поставок',
            desc: 'Разработан прототип агента динамической маршрутизации для расчета оптимальных мультимодальных коридоров через страны СНГ, Центральной Азии и порты Балтии. Система объединяет исторические задержки, динамические очереди на таможне и текущие погодные условия для выбора наиболее безопасных и экономически выгодных маршрутов.',
            metrics: [
                'Сокращение транзитного времени доставки грузов в среднем на 22%',
                'Моделирование динамического расхода топлива снизило углеродные выбросы на 14%',
                'Симуляция параметров загрузки нескольких транспортных средств с использованием алгоритмов жадной оптимизации'
            ],
            tech: ['Python', 'Pandas', 'Dijkstra Routing', 'Dynamic Programming', 'Google Maps API']
        }
    },
    'demand-forecasting': {
        en: {
            title: 'Predictive Demand Forecasting Model',
            category: 'Machine Learning',
            desc: 'A robust time-series analytical script built to prevent warehouse backlogs and dynamic corridor bottlenecks. The model reviews preceding container throughput, seasonal trade variations, and local market currency indexes to predict import demand.',
            metrics: [
                'Attained over 99.2% forecast validity for 3PL freight storage levels',
                'Prevented spot allocation shortages during holiday shipping surges',
                'Optimized space distribution in cargo container networks'
            ],
            tech: ['Python Scikit-Learn', 'XGBoostRegressor', 'Matplotlib', 'SQL databases']
        },
        uz: {
            title: 'Bashoratli Talab Prognozi Modeli',
            category: 'Mashinali O\'rganish',
            desc: 'Omborlarda yuklar to\'planishi va tranzit yo\'laklaridagi to\'siqlarni oldindan aniqlash uchun qurilgan vaqtli qatorlar (time-series) tahlili modeli. Model import hajmini bashorat qilish uchun tarixiy konteyner oqimini va mavsumiy ko\'rsatkichlarni tahlil qiladi.',
            metrics: [
                '3PL logistika omborlarida yuk hajmini 99.2% aniqlik bilan prognoz qildi',
                'Mavsumiy bayramlar davridagi yuk tirbandliklarining oldi olindi',
                'Konteyner yuk zanjiri sig\'imini to\'liq optimallashtirdi'
            ],
            tech: ['Python Scikit-Learn', 'XGBoostRegressor', 'Matplotlib', 'SQL ma\'lumotlar bazasi']
        },
        ru: {
            title: 'Прогностическая модель прогнозирования спроса',
            category: 'Машинное обучение',
            desc: 'Надежный аналитический скрипт временных рядов, созданный для предотвращения избытка запасов на складах и заторов в транзитных коридорах. Модель анализирует предыдущую пропускную способность контейнеров, сезонные колебания торговли и индексы местной валюты для прогнозирования спроса на импорт.',
            metrics: [
                'Достигнута точность прогнозирования более 99.2% для уровней хранения грузов 3PL',
                'Предотвращен дефицит спотовых мест во время пиковых праздничных перевозок',
                'Оптимизировано распределение пространства в сетях грузовых контейнеров'
            ],
            tech: ['Python Scikit-Learn', 'XGBoostRegressor', 'Matplotlib', 'SQL databases']
        }
    },
    'dashboard-dev': {
        en: {
            title: 'Freight Tracking & Logistics Dashboard',
            category: 'Data Visualization & BI',
            desc: 'A high-impact Business Intelligence platform displaying raw operational KPIs for freight forwarding actions. Analyzes margin tracking, route cost analysis, transporter performance indexes (OTD), and gross freight volume metrics.',
            metrics: [
                'Combined disparate excel reports into an instant, self-updating data hub',
                'Identified lane margins, assisting in the optimization of corridor pricing',
                'Boosted sales managers\' reporting efficiency by 40%'
            ],
            tech: ['Power BI Desktop', 'Microsoft SQL Server', 'DAX language', 'ETL workflows']
        },
        uz: {
            title: 'Yuklarni Kuzatish va Logistika Dashboardi',
            category: 'Ma\'lumotlar Vizualizatsiyasi va BI',
            desc: 'Ekspeditorlik operatsiyalari bo\'yicha asosiy KPI ko\'rsatkichlarini taqdim etuvchi yuqori samarali tahliliy boshqaruv paneli (dashboard). Marja, transport xarajatlari, hamkor kompaniyalarning o\'z vaqtida yetkazish ko\'rsatkichlarini (OTD) tahlil qiladi.',
            metrics: [
                'Tarqoq hisobotlarni yagona, avtomatik yangilanadigan tizimga birlashtirdi',
                'Yo\'nalishlar bo\'yicha marjani aniqlab, narx shakllanishini optimallashtirdi',
                'Savdo menejerlarining hisobot tayyorlash vaqtini 40% ga qisqartirdi'
            ],
            tech: ['Power BI Desktop', 'Microsoft SQL Server', 'DAX tili', 'ETL ish oqimlari']
        },
        ru: {
            title: 'Панель отслеживания грузов и логистики',
            category: 'Визуализация данных и BI',
            desc: 'Высокоэффективная платформа бизнес-аналитики (BI), отображающая ключевые операционные показатели (KPI) для экспедиторских операций. Анализирует маржинальность, затраты на маршруты, индексы эффективности перевозчиков (OTD) и общий объем грузоперевозок.',
            metrics: [
                'Объединение разрозненных отчетов Excel в единый автоматический обновляемый центр данных',
                'Выявление маржинальности по направлениям для оптимизации тарифов в коридорах',
                'Повышение эффективности отчетности менеджеров по продажам на 40%'
            ],
            tech: ['Power BI Desktop', 'Microsoft SQL Server', 'DAX language', 'ETL workflows']
        }
    },
    'nlp-contract': {
        en: {
            title: 'Bilingual NLP Contract Analyzer',
            category: 'Natural Language Processing',
            desc: 'A specialized natural language processing toolkit created to parse international shipping agreements, CMR transit bills, and sea bills of lading. Automatically extracts contracting parties, detects cargo weight mismatches, and highlights potential insurance liability triggers.',
            metrics: [
                'Automated document verification, reducing manual checking by 50%',
                'Flagged hidden operational penalties and liability overlaps in drafts',
                'High semantic accuracy on both Russian and English logistical legal documents'
            ],
            tech: ['LlamaIndex', 'HuggingFace Transformers', 'Regular Expressions', 'Python NLTK']
        },
        uz: {
            title: 'Ikki Tilli NLP Shartnoma Tahlilchisi',
            category: 'Tabiiy Tilni Qayta Ishlash (NLP)',
            desc: 'Xalqaro yuk shartnomalari, CMR yuk xatlari va dengiz konosamentlarini tahlil qilish uchun maxsus yaratilgan tabiiy tilni qayta ishlash dasturi. Tizim tomonlarni avtomatik aniqlaydi, yuk og\'irligi nomuvofiqligini tekshiradi va sug\'urta majburiyatlari bo\'yicha ogohlantiradi.',
            metrics: [
                'Hujjatlarni qo\'lda tekshirish vaqtini 50% ga qisqartirdi',
                'Shartnoma loyihalaridagi yashirin jarimalar va majburiyatlarni aniqladi',
                'Rus va ingliz tillaridagi logistika shartnomalarini yuqori aniqlikda tahlil qildi'
            ],
            tech: ['LlamaIndex', 'HuggingFace Transformers', 'Regular Expressions', 'Python NLTK']
        },
        ru: {
            title: 'Двуязычный NLP-анализатор контрактов',
            category: 'Обработка естественного языка (NLP)',
            desc: 'Специализированный инструментарий обработки естественного языка, созданный для анализа международных транспортных соглашений, накладных CMR и морских коносаментов. Автоматически извлекает договаривающиеся стороны, обнаруживает расхождения в весе груза и выделяет потенциальные риски страховой ответственности.',
            metrics: [
                'Автоматизированная проверка документов сократила время ручной проверки на 50%',
                'Выявление скрытых операционных штрафов и дублирования ответственности в проектах документов',
                'Высокая семантическая точность при анализе логистических и юридических документов на русском и английском языках'
            ],
            tech: ['LlamaIndex', 'HuggingFace Transformers', 'Regular Expressions', 'Python NLTK']
        }
    }
};

function openProjectModal(id) {
    const modal = document.getElementById('project-modal');
    const container = document.getElementById('modal-project-content');
    
    // Choose active language context
    let currentLang = 'en';
    if (document.body.classList.contains('lang-uz')) {
        currentLang = 'uz';
    } else if (document.body.classList.contains('lang-ru')) {
        currentLang = 'ru';
    }
    
    const data = projectData[id][currentLang];
    
    if (!data) return;
    
    let techTags = '';
    data.tech.forEach(t => {
        techTags += `<span class="tag">${t}</span>`;
    });
    
    let metricItems = '';
    data.metrics.forEach(m => {
        metricItems += `<li>${m}</li>`;
    });
    
    let modalMetricsTitle = 'Key Achievements & Metrics';
    if (currentLang === 'uz') {
        modalMetricsTitle = 'Asosiy Yutuqlar va Ko\'rsatkichlar';
    } else if (currentLang === 'ru') {
        modalMetricsTitle = 'Ключевые достижения и показатели';
    }
    
    container.innerHTML = `
        <span class="modal-header-tag">${data.category}</span>
        <h3 class="modal-title">${data.title}</h3>
        <p class="modal-desc">${data.desc}</p>
        
        <div class="modal-metrics-box">
            <h4 class="modal-metrics-title">
                ${modalMetricsTitle}
            </h4>
            <ul class="modal-metrics-list">
                ${metricItems}
            </ul>
        </div>
        
        <div class="modal-tech-list project-tags">
            ${techTags}
        </div>
    `;
    
    modal.classList.add('active');
    document.body.classList.add('overflow-hidden');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.classList.remove('overflow-hidden');
}

/* ==========================================================================
   BILINGUAL CONTACT FORM MANAGER
   ========================================================================== */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('form-submit-btn');
    const statusDiv = document.getElementById('form-status');
    let currentLang = 'en';
    if (document.body.classList.contains('lang-uz')) {
        currentLang = 'uz';
    } else if (document.body.classList.contains('lang-ru')) {
        currentLang = 'ru';
    }
    
    // Show spinner & disable buttons
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    
    if (currentLang === 'uz') {
        submitBtn.innerHTML = 'Yuborilmoqda... <span class="badge-dot animate-pulse" style="background-color: white"></span>';
    } else if (currentLang === 'ru') {
        submitBtn.innerHTML = 'Отправка... <span class="badge-dot animate-pulse" style="background-color: white"></span>';
    } else {
        submitBtn.innerHTML = 'Sending Message... <span class="badge-dot animate-pulse" style="background-color: white"></span>';
    }
    
    // Simulate API pipeline network request latency
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        
        // Reset submit button text with SVG
        const svgCode = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
        
        if (currentLang === 'uz') {
            submitBtn.innerHTML = `Xabar yuborish ${svgCode}`;
            statusDiv.className = 'form-status success';
            statusDiv.textContent = 'Rahmat! Sizning xabaringiz muvaffaqiyatli yuborildi. Nozimjon tez orada siz bilan bog\'lanadi.';
        } else if (currentLang === 'ru') {
            submitBtn.innerHTML = `Отправить сообщение ${svgCode}`;
            statusDiv.className = 'form-status success';
            statusDiv.textContent = 'Спасибо! Ваше сообщение успешно отправлено. Нозимжон свяжется с вами в ближайшее время.';
        } else {
            submitBtn.innerHTML = `Send Message ${svgCode}`;
            statusDiv.className = 'form-status success';
            statusDiv.textContent = 'Thank you! Your message has been sent successfully. Nozimjon will contact you shortly.';
        }
        
        // Clear inputs
        document.getElementById('contact-form').reset();
        
        // Fade out success status after 6 seconds
        statusDiv.style.display = 'block';
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 6000);
        
    }, 1500);
}
