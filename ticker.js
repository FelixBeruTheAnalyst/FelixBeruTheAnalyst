// ================================================
// BeruAnalytics — ticker.js
// Live Kenya Data Ticker
// Teaches: fetch(), async/await, Promise.all(),
//          setInterval(), dynamic DOM, error handling
// ================================================

// ── LIVE CLOCK ──
// Updates every second showing Nairobi time
function updateClock() {
    const timeEl = document.getElementById('tickerTime');
    if (!timeEl) return;

    // toLocaleTimeString with Nairobi timezone
    const now = new Date();
    const time = now.toLocaleTimeString('en-KE', {
        timeZone: 'Africa/Nairobi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    timeEl.textContent = `${time} EAT`;
}

// Start clock immediately and update every second
updateClock();
setInterval(updateClock, 1000);

// ── DATA SOURCES ──
// We use free APIs that don't require API keys

// Exchange rates — exchangerate-api free tier
const EXCHANGE_API = 'https://open.er-api.com/v6/latest/USD';

// Open-Meteo — free weather API, no key needed
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast?latitude=-1.2921&longitude=36.8219&current=temperature_2m,weathercode,windspeed_10m&timezone=Africa%2FNairobi';

// Rest Countries — Kenya data
const COUNTRY_API = 'https://restcountries.com/v3.1/alpha/KE';

// ── WEATHER CODE TO DESCRIPTION ──
function getWeatherDesc(code) {
    const codes = {
        0: '☀️ Clear',
        1: '🌤 Mostly Clear',
        2: '⛅ Partly Cloudy',
        3: '☁️ Overcast',
        45: '🌫 Foggy',
        48: '🌫 Icy Fog',
        51: '🌦 Light Drizzle',
        61: '🌧 Light Rain',
        63: '🌧 Rain',
        65: '🌧 Heavy Rain',
        71: '❄️ Light Snow',
        80: '🌦 Showers',
        95: '⛈ Thunderstorm',
    };
    return codes[code] || '🌤 Fair';
}

// ── FETCH EXCHANGE RATES ──
// async function — waits for API response
async function fetchExchangeRates() {
    try {
        // fetch() returns a Promise — await pauses until resolved
        const response = await fetch(EXCHANGE_API);

        // Check if response is ok (status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        // Parse JSON response — also returns a Promise
        const data = await response.json();

        // Extract KES rate (USD to KES)
        const usdToKes = data.rates.KES;
        const eurToKes = data.rates.KES / data.rates.EUR;
        const gbpToKes = data.rates.KES / data.rates.GBP;

        return {
            usdKes: usdToKes.toFixed(2),
            eurKes: eurToKes.toFixed(2),
            gbpKes: gbpToKes.toFixed(2),
            lastUpdate: new Date(data.time_last_update_utc)
                .toLocaleDateString('en-KE')
        };
    } catch (error) {
        // try/catch handles network errors gracefully
        console.warn('Exchange rate fetch failed:', error.message);
        return null;
    }
}

// ── FETCH WEATHER ──
async function fetchWeather() {
    try {
        const response = await fetch(WEATHER_API);
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const data = await response.json();

        return {
            temp: Math.round(data.current.temperature_2m),
            desc: getWeatherDesc(data.current.weathercode),
            wind: Math.round(data.current.windspeed_10m)
        };
    } catch (error) {
        console.warn('Weather fetch failed:', error.message);
        return null;
    }
}

// ── BUILD TICKER ITEMS ──
function buildTickerHTML(rates, weather) {
    const items = [];

    // Weather
    if (weather) {
        items.push(`
            <span class="ticker-item">
                <span class="ticker-label-small">Nairobi</span>
                <span class="ticker-value neutral">
                    ${weather.desc} ${weather.temp}°C
                </span>
            </span>
        `);
    }

    // Exchange rates
    if (rates) {
        items.push(`
            <span class="ticker-item">
                <span class="ticker-label-small">USD/KES</span>
                <span class="ticker-value up">KES ${rates.usdKes}</span>
            </span>
        `);
        items.push(`
            <span class="ticker-item">
                <span class="ticker-label-small">EUR/KES</span>
                <span class="ticker-value up">KES ${rates.eurKes}</span>
            </span>
        `);
        items.push(`
            <span class="ticker-item">
                <span class="ticker-label-small">GBP/KES</span>
                <span class="ticker-value up">KES ${rates.gbpKes}</span>
            </span>
        `);
    }

    // Static useful items
    items.push(`
        <span class="ticker-item">
            <span class="ticker-label-small">Platform</span>
            <span class="ticker-value neutral">
                BeruAnalytics v1.0 🚀
            </span>
        </span>
    `);

    items.push(`
        <span class="ticker-item">
            <span class="ticker-label-small">Built in</span>
            <span class="ticker-value neutral">Nairobi, Kenya 🇰🇪</span>
        </span>
    `);

    items.push(`
        <span class="ticker-item">
            <span class="ticker-label-small">Stack</span>
            <span class="ticker-value neutral">
                Python · Streamlit · JS
            </span>
        </span>
    `);

    if (rates) {
        items.push(`
            <span class="ticker-item">
                <span class="ticker-label-small">Rates updated</span>
                <span class="ticker-value neutral">${rates.lastUpdate}</span>
            </span>
        `);
    }

    // Duplicate items for seamless loop
    const allItems = [...items, ...items];
    return allItems.join('');
}

// ── MAIN TICKER FUNCTION ──
// Promise.all() runs multiple async functions simultaneously
// Much faster than running them one by one
async function loadTickerData() {
    const tickerContent = document.getElementById('tickerContent');
    if (!tickerContent) return;

    try {
        // Run both fetches at the same time — parallel not sequential
        const [rates, weather] = await Promise.all([
            fetchExchangeRates(),
            fetchWeather()
        ]);

        // Build and inject HTML
        tickerContent.innerHTML = buildTickerHTML(rates, weather);

        // Log success
        console.log('✅ Ticker data loaded', { rates, weather });

    } catch (error) {
        console.error('Ticker load error:', error);
        tickerContent.innerHTML = `
            <span class="ticker-item">
                <span class="ticker-value neutral">
                    🇰🇪 BeruAnalytics — AI-Powered Data Analytics |
                    Built in Nairobi, Kenya
                </span>
            </span>
        `;
    }
}

// ── INITIALIZE ──
// Load on page start
loadTickerData();

// Auto-refresh every 5 minutes
// setInterval runs a function repeatedly
setInterval(loadTickerData, 5 * 60 * 1000);

// ── PAUSE ON HOVER ──
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
    tickerTrack.addEventListener('mouseenter', () => {
        const content = document.getElementById('tickerContent');
        if (content) content.style.animationPlayState = 'paused';
    });
    tickerTrack.addEventListener('mouseleave', () => {
        const content = document.getElementById('tickerContent');
        if (content) content.style.animationPlayState = 'running';
    });
}

console.log('📡 Ticker initialized — fetching live Kenya data...');