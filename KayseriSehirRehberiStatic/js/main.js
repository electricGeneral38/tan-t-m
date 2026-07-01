/**
 * Kayseri Şehir Rehberi - JavaScript Etkileşim Kodları (Statik Sürüm)
 * İçerik: Dinamik Hava Durumu Simülasyonu, Kategori Filtreleme, Detay Modalı ve Mobil Menü
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobil Menü Yönetimi
    initMobileMenu();

    // 2. Dinamik Hava Durumu Simülasyonu
    initWeatherSimulator();

    // 3. Gezilecek Yerler Filtreleme Sistemi
    initPlacesFilter();

    // 4. Gastronomi Modal Yönetimi
    initGastronomyModal();
});

/**
 * Mobil Menü Açma/Kapatma fonksiyonu.
 */
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Buton simgesini değiştir (Menü açıldığında 'X', kapalıyken hamburger menü simgesi)
            menuBtn.innerHTML = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Sayfa tıklandığında menüyü kapat
        document.addEventListener('click', (e) => {
            if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                menuBtn.innerHTML = '☰';
            }
        });
    }
}

/**
 * Kayseri Güncel Hava Durumunu Simüle Eden JavaScript Bileşeni.
 */
function initWeatherSimulator() {
    const weatherBtn = document.getElementById('weather-refresh-btn');
    if (!weatherBtn) return;

    // Kayseri için olası hava durumu senaryoları
    const weatherScenarios = [
        {
            temp: '28°C',
            condition: 'Güneşli',
            desc: 'Erciyes zirvesinde pırıl pırıl bir gün. Gezi için harika bir hava!',
            icon: '☀️',
            humidity: '%35 Nem',
            wind: '12 km/s Kuzey Rüzgarı'
        },
        {
            temp: '-2°C',
            condition: 'Yoğun Kar Yağışlı',
            desc: 'Erciyes Kayak Merkezi\'nde taze toz kar var. Kayak sezonu zirvede!',
            icon: '❄️',
            humidity: '%85 Nem',
            wind: '22 km/s Güney Rüzgarı'
        },
        {
            temp: '14°C',
            condition: 'Parçalı Bulutlu',
            desc: 'Kayseri semalarında hafif bulutlu, tatlı sert serinlikte bir hava.',
            icon: '⛅',
            humidity: '%50 Nem',
            wind: '8 km/s Doğu Rüzgarı'
        },
        {
            temp: '11°C',
            condition: 'Hafif Sağanak Yağışlı',
            desc: 'Tarihi sokaklarda yürürken yanınıza şemsiye almayı unutmayın.',
            icon: '🌧️',
            humidity: '%78 Nem',
            wind: '15 km/s Batı Rüzgarı'
        }
    ];

    // Sayfa yüklendiğinde rastgele bir hava durumu getir
    updateWeather(weatherScenarios);

    // Güncelle butonuna basınca animasyonlu olarak yeni bir hava durumu seç
    weatherBtn.addEventListener('click', () => {
        // Buton yükleniyor durumuna geçsin
        weatherBtn.textContent = 'Güncelleniyor...';
        weatherBtn.disabled = true;

        setTimeout(() => {
            updateWeather(weatherScenarios);
            weatherBtn.textContent = 'Durumu Güncelle';
            weatherBtn.disabled = false;
        }, 800);
    });
}

function updateWeather(scenarios) {
    // Mevcut duruma göre farklı bir senaryo seç
    const randomIndex = Math.floor(Math.random() * scenarios.length);
    const selected = scenarios[randomIndex];

    const tempEl = document.getElementById('w-temp');
    const condEl = document.getElementById('w-cond');
    const descEl = document.getElementById('w-desc');
    const iconEl = document.getElementById('w-icon');
    const humidityEl = document.getElementById('w-humidity');
    const windEl = document.getElementById('w-wind');

    if (tempEl) tempEl.textContent = selected.temp;
    if (condEl) condEl.textContent = selected.condition;
    if (descEl) descEl.textContent = selected.desc;
    if (iconEl) iconEl.textContent = selected.icon;
    if (humidityEl) humidityEl.textContent = selected.humidity;
    if (windEl) windEl.textContent = selected.wind;
}

/**
 * Gezilecek Yerler Kategorilerine Göre İstemci Tarafında Filtreleme.
 */
function initPlacesFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.place-card');

    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Aktif buton stilini değiştir
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    // Yumuşak geçişle kartı göster
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Yumuşak geçişle kartı gizle
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/**
 * Gastronomi Tarifleri ve Tarihçeleri Gösteren Detay Modalı.
 */
function initGastronomyModal() {
    const modalButtons = document.querySelectorAll('.food-btn');
    const overlay = document.getElementById('gastronomy-modal');
    const closeBtn = document.getElementById('modal-close-btn');

    if (!overlay || !closeBtn) return;

    const mImage = document.getElementById('modal-img');
    const mTag = document.getElementById('modal-tag');
    const mTitle = document.getElementById('modal-title');
    const mContent = document.getElementById('modal-content-text');

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const foodName = button.getAttribute('data-name');
            const foodImage = button.getAttribute('data-image');
            const mode = button.getAttribute('data-mode'); // 'recipe' veya 'history'
            const textContent = button.getAttribute('data-content');

            if (mImage) mImage.src = foodImage;
            if (mTitle) mTitle.textContent = foodName;
            
            if (mTag) {
                mTag.textContent = mode === 'recipe' ? 'YEMEK TARİFİ' : 'LEZZETİN TARİHÇESİ';
                if (mode === 'recipe') {
                    mTag.style.color = 'var(--color-secondary)';
                } else {
                    mTag.style.color = 'var(--color-accent-red)';
                }
            }

            if (mContent) {
                // Eğer tarif modundaysa adımları daha okunabilir yapmak için listeyebiliriz
                if (mode === 'recipe') {
                    const steps = textContent.split('. ');
                    let formattedHtml = '<div class="modal-step-title">Nasıl Hazırlanır?</div><ol style="margin-left: 1.2rem; display: flex; flex-direction: column; gap: 0.5rem;">';
                    steps.forEach(step => {
                        if (step.trim()) {
                            formattedHtml += `<li>${step.trim()}.</li>`;
                        }
                    });
                    formattedHtml += '</ol>';
                    mContent.innerHTML = formattedHtml;
                } else {
                    mContent.innerHTML = `<div class="modal-step-title">Kültür ve Geçmiş</div><p>${textContent}</p>`;
                }
            }

            // Modalı aç
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Arka plan kaymasını engelle
        });
    });

    // Modalı Kapatma Eylemleri
    const closeModal = () => {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    });

    // ESC tuşu ile kapatma
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeModal();
        }
    });
}
