// ========================================
// API CONFIGURATION
// ========================================

const API_BASE_URL = 'https://ll.thespacedevs.com/2.2.0';
const API_ENDPOINT = `${API_BASE_URL}/launch/upcoming/`;

// Country code to flag emoji mapping
const countryFlags = {
    'USA': '🇺🇸',
    'RUS': '🇷🇺',
    'CHN': '🇨🇳',
    'IND': '🇮🇳',
    'JPN': '🇯🇵',
    'KOR': '🇰🇷',
    'FRA': '🇫🇷',
    'GBR': '🇬🇧',
    'ITA': '🇮🇹',
    'DEU': '🇩🇪',
    'ESP': '🇪🇸',
    'CAN': '🇨🇦',
    'AUS': '🇦🇺',
    'BRA': '🇧🇷',
    'IRN': '🇮🇷',
    'ISR': '🇮🇱',
    'NZL': '🇳🇿',
    'KAZ': '🇰🇿',
    'UKR': '🇺🇦',
    'PRK': '🇰🇵'
};

// ESA countries use EU flag
const esaCountries = ['FRA', 'DEU', 'ITA', 'ESP', 'GBR', 'BEL', 'NLD', 'SWE', 'CHE', 'NOR', 'DNK'];

let allLaunches = [];
let filteredLaunches = [];

// ========================================
// FETCH LAUNCHES FROM API
// ========================================

async function fetchLaunches() {
    const loadingElement = document.getElementById('loading');
    const launchesGrid = document.getElementById('launches-grid');
    const noResults = document.getElementById('no-results');
    
    if (loadingElement) loadingElement.style.display = 'block';
    if (launchesGrid) launchesGrid.innerHTML = '';
    if (noResults) noResults.style.display = 'none';
    
    try {
        const response = await fetch(`${API_ENDPOINT}?limit=100&mode=detailed`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        allLaunches = data.results;
        filteredLaunches = [...allLaunches];
        
        console.log(`✅ Loaded ${allLaunches.length} launches`);
        
        displayLaunches(filteredLaunches);
        
    } catch (error) {
        console.error('❌ Error fetching launches:', error);
        if (launchesGrid) {
            launchesGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                    <h2 style="font-family: 'Space Grotesk', sans-serif; font-size: 32px; color: #F44336; margin-bottom: 20px;">ERROR LOADING LAUNCHES</h2>
                    <p style="color: #757575; font-size: 16px;">Please check your connection and try again.</p>
                </div>
            `;
        }
    } finally {
        if (loadingElement) loadingElement.style.display = 'none';
    }
}

// ========================================
// GET COUNTRY FLAG
// ========================================

function getCountryFlag(launch) {
    // Try to get country from pad location
    let countryCode = null;
    
    if (launch.pad && launch.pad.location && launch.pad.location.country_code) {
        countryCode = launch.pad.location.country_code;
    }
    
    // Check if it's an ESA launch
    if (launch.launch_service_provider) {
        const provider = launch.launch_service_provider.name.toLowerCase();
        if (provider.includes('arianespace') || provider.includes('esa') || provider.includes('european')) {
            return '🇪🇺';
        }
    }
    
    // Return flag or default
    if (countryCode && countryFlags[countryCode]) {
        return countryFlags[countryCode];
    }
    
    // Check if country is ESA member
    if (countryCode && esaCountries.includes(countryCode)) {
        return '🇪🇺';
    }
    
    // Default flag
    return '🌍';
}

// ========================================
// GET STATUS CLASS
// ========================================

function getStatusClass(statusAbbrev) {
    const statusMap = {
        'Go': 'status-go',
        'TBD': 'status-tbd',
        'TBC': 'status-tbd',
        'Hold': 'status-hold',
        'Success': 'status-success',
        'Failure': 'status-failure'
    };
    
    return statusMap[statusAbbrev] || 'status-tbd';
}

// ========================================
// CREATE LAUNCH CARD
// ========================================

function createLaunchCard(launch) {
    const card = document.createElement('div');
    card.className = 'launch-card';
    card.setAttribute('data-country', launch.pad?.location?.country_code || '');
    card.setAttribute('data-date', launch.net);
    
    // Get image
    const imageUrl = launch.image || (launch.rocket?.configuration?.image_url) || 'https://via.placeholder.com/400x300/757575/FFFFFF?text=No+Image';
    
    // Get flag
    const flag = getCountryFlag(launch);
    
    // Get mission name
    const missionName = launch.name || 'Unknown Mission';
    
    // Get rocket name
    const rocketName = launch.rocket?.configuration?.name || 'Unknown Rocket';
    
    // Get agency
    const agency = launch.launch_service_provider?.name || 'Unknown Agency';
    
    // Get location
    const location = launch.pad?.location?.name || 'Unknown Location';
    
    // Get date/time
    const launchDate = new Date(launch.net);
    const dateStr = launchDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Get status
    const status = launch.status?.abbrev || 'TBD';
    const statusClass = getStatusClass(status);
    
    card.innerHTML = `
        <div class="card-header">
            <img src="${imageUrl}" alt="${missionName}" class="card-image" loading="lazy">
            <div class="card-flag">${flag}</div>
        </div>
        <div class="card-content">
            <h3 class="card-mission-name">${missionName}</h3>
            <div class="card-rocket">${rocketName}</div>
            <div class="card-agency">${agency}</div>
            <div class="card-location">${location}</div>
            <div class="card-datetime">${dateStr}</div>
            <div class="card-countdown">
                <div class="countdown-time" data-target="${launch.net}">Calculating...</div>
            </div>
            <span class="card-status ${statusClass}">${status}</span>
        </div>
    `;
    
    return card;
}

// ========================================
// DISPLAY LAUNCHES
// ========================================

function displayLaunches(launches) {
    const launchesGrid = document.getElementById('launches-grid');
    const noResults = document.getElementById('no-results');
    
    if (!launchesGrid) return;
    
    launchesGrid.innerHTML = '';
    
    if (launches.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';
    
    launches.forEach((launch, index) => {
        const card = createLaunchCard(launch);
        launchesGrid.appendChild(card);
    });
    
    // Reinitialize scroll reveal
    setTimeout(() => {
        const cards = document.querySelectorAll('.launch-card');
        cards.forEach(card => {
            revealObserver.observe(card);
        });
    }, 100);
    
    // Start countdowns
    if (typeof startAllCountdowns === 'function') {
        startAllCountdowns();
    }
}

// ========================================
// FILTERS
// ========================================

const countryFilter = document.getElementById('country-filter');
const dateStartFilter = document.getElementById('date-start');
const dateEndFilter = document.getElementById('date-end');
const resetButton = document.getElementById('reset-filters');

function applyFilters() {
    let filtered = [...allLaunches];
    
    // Country filter
    const selectedCountry = countryFilter?.value;
    if (selectedCountry) {
        filtered = filtered.filter(launch => {
            const launchCountry = launch.pad?.location?.country_code || '';
            
            // Special handling for ESA
            if (selectedCountry === 'FRA') {
                const provider = launch.launch_service_provider?.name?.toLowerCase() || '';
                if (provider.includes('arianespace') || provider.includes('esa')) {
                    return true;
                }
            }
            
            return launchCountry === selectedCountry;
        });
    }
    
    // Date range filter
    const startDate = dateStartFilter?.value;
    const endDate = dateEndFilter?.value;
    
    if (startDate) {
        const start = new Date(startDate);
        filtered = filtered.filter(launch => new Date(launch.net) >= start);
    }
    
    if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filtered = filtered.filter(launch => new Date(launch.net) <= end);
    }
    
    filteredLaunches = filtered;
    displayLaunches(filteredLaunches);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedFilter = debounce(applyFilters, 300);

if (countryFilter) {
    countryFilter.addEventListener('change', applyFilters);
}

if (dateStartFilter) {
    dateStartFilter.addEventListener('change', applyFilters);
}

if (dateEndFilter) {
    dateEndFilter.addEventListener('change', applyFilters);
}

if (resetButton) {
    resetButton.addEventListener('click', () => {
        if (countryFilter) countryFilter.value = '';
        if (dateStartFilter) dateStartFilter.value = '';
        if (dateEndFilter) dateEndFilter.value = '';
        applyFilters();
    });
}

// ========================================
// INITIALIZE
// ========================================

if (document.getElementById('launches-grid')) {
    fetchLaunches();
}

console.log('🛰️ API Module loaded');