// ==========================================================================
// SEOUL PUBLIC TOILET MAP - CORE LOGIC
// ==========================================================================

// Global state variables
let map;
let markersLayer;
let toilets = [];
let selectedToilet = null;
let activeRatingInput = 5; // Default review rating selection
let mapClickLatLng = null; // Temp storage for map double-click coords

// District coordinates mapping for centering / zooming
const DISTRICT_COORDS = {
  "성북구": [37.5894, 127.0167],
  "동대문구": [37.5744, 127.0397],
  "중구": [37.5635, 126.9846],
  "강남구": [37.4979, 127.0276],
  "마포구": [37.5575, 126.9245],
  "용산구": [37.5345, 126.9946],
  "종로구": [37.5726, 126.9770],
  "송파구": [37.5137, 127.1026],
  "영등포구": [37.5284, 126.9332]
};

// Korea University Anam Campus Center Coordinates
const KU_CAMPUS_CENTER = [37.5878, 127.0295]; 

// ==========================================================================
// 1. INITIALIZATION & DATA SYNC
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Sync dataset with localStorage to persist reviews/additions
  initDatabase();
  
  // Initialize Leaflet Map
  initMap();
  
  // Register DOM Event Listeners
  initEventListeners();
  
  // Initial Rendering
  renderToiletList();
  updateMapMarkers();
  updateStatsDashboard();
  
  // Create icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

function initDatabase() {
  const localData = localStorage.getItem("seoul_toilet_map_data");
  if (localData) {
    try {
      toilets = JSON.parse(localData);
    } catch (e) {
      console.error("Error parsing local toilet data, resetting.", e);
      toilets = [...window.toiletData];
      saveDatabase();
    }
  } else {
    toilets = [...window.toiletData];
    saveDatabase();
  }
}

function saveDatabase() {
  localStorage.setItem("seoul_toilet_map_data", JSON.stringify(toilets));
}

// ==========================================================================
// 2. MAP SETUP & MARKER MANAGEMENT
// ==========================================================================
function initMap() {
  // Center initially on Seoul (slightly north-east to capture KU and center tourist spots)
  map = L.map("map", {
    center: [37.5645, 127.0050],
    zoom: 13,
    zoomControl: true,
    doubleClickZoom: false // Disable default double click zoom to allow registration
  });

  // Use CartoDB Dark Matter tile layer for an elegant, premium dark dashboard look
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);

  markersLayer = L.layerGroup().addTo(map);

  // Map click interactions
  map.on("dblclick", (e) => {
    openRegisterModalFromCoords(e.latlng.lat, e.latlng.lng);
  });
}

function updateMapMarkers() {
  markersLayer.clearLayers();
  
  const filtered = getFilteredToilets();
  
  filtered.forEach(toilet => {
    let iconClass = "seoul-marker";
    let iconMarkup = '<i data-lucide="toilet" class="marker-inner-icon"></i>';
    
    if (toilet.category === "ku") {
      iconClass = "ku-marker";
      iconMarkup = '<span style="font-weight:900; font-size:9px; color:#ffffff;">KU</span>';
    } else if (toilet.id.startsWith("user-added")) {
      iconClass = "user-added-marker";
      iconMarkup = '<i data-lucide="map-pin" class="marker-inner-icon"></i>';
    }
    
    // Create Custom Leaflet DivIcon
    const customIcon = L.divIcon({
      html: `<div class="custom-marker-icon ${iconClass}">${iconMarkup}</div>`,
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });
    
    // Custom styled popup content
    const popupContent = `
      <div class="popup-toilet-info">
        <div class="popup-title">${toilet.name}</div>
        <div class="popup-address">${toilet.address}</div>
        <div class="popup-meta-row">
          <div class="popup-rating">
            <i data-lucide="star" style="width:12px;height:12px;fill:#f59e0b;color:#f59e0b;"></i>
            <span>${toilet.cleanlinessRating.toFixed(1)}</span> (${toilet.reviews ? toilet.reviews.length : 0})
          </div>
          <span class="ku-tag" style="font-size:0.6rem; ${toilet.category !== 'ku' ? 'display:none;' : ''}">고려대</span>
        </div>
        <button class="popup-btn" onclick="selectAndShowToilet('${toilet.id}')">상세 정보 보기</button>
      </div>
    `;
    
    const marker = L.marker([toilet.lat, toilet.lng], { icon: customIcon })
      .bindPopup(popupContent, { closeButton: true })
      .on("click", () => {
        // Highlighting item in sidebar
        highlightCardInSidebar(toilet.id);
      });
      
    markersLayer.addLayer(marker);
  });
  
  // Re-trigger Lucide icon renders inside custom marker/popup HTML
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Global scope access for popup button click
window.selectAndShowToilet = function(id) {
  const toilet = toilets.find(t => t.id === id);
  if (toilet) {
    showToiletDetails(toilet);
    // Pan and zoom map slightly to focus
    map.setView([toilet.lat, toilet.lng], 16);
  }
};

// ==========================================================================
// 3. SEARCH & FILTER LOGIC
// ==========================================================================
function getFilteredToilets() {
  const searchQuery = document.getElementById("search-input").value.trim().toLowerCase();
  
  const filter24h = document.getElementById("filter-24h").checked;
  const filterDisabled = document.getElementById("filter-disabled").checked;
  const filterDiaper = document.getElementById("filter-diaper").checked;
  const filterEmergency = document.getElementById("filter-emergency").checked;
  const filterRating = parseFloat(document.getElementById("filter-rating-select").value);
  
  const filterCategory = document.querySelector('input[name="filter-category"]:checked').value;
  
  return toilets.filter(toilet => {
    // 1. Search Matches (name, address, district)
    const matchesSearch = 
      toilet.name.toLowerCase().includes(searchQuery) ||
      toilet.address.toLowerCase().includes(searchQuery) ||
      toilet.district.toLowerCase().includes(searchQuery);
      
    if (!matchesSearch) return false;
    
    // 2. Multi-amenities check
    if (filter24h && !toilet.opens24h) return false;
    if (filterDisabled && !toilet.hasDisabled) return false;
    if (filterDiaper && !toilet.hasDiaperTable) return false;
    if (filterEmergency && !toilet.hasEmergencyBell) return false;
    
    // 3. Rating Check
    if (toilet.cleanlinessRating < filterRating) return false;
    
    // 4. Category filter (KU vs General Seoul)
    if (filterCategory === "ku" && toilet.category !== "ku") return false;
    if (filterCategory === "seoul" && toilet.category === "ku") return false;
    
    return true;
  });
}

function handleSearchAutocomplete() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const dropdown = document.getElementById("search-results");
  const clearBtn = document.getElementById("search-clear");
  
  if (query.length === 0) {
    dropdown.classList.add("hidden");
    clearBtn.classList.add("hidden");
    return;
  }
  
  clearBtn.classList.remove("hidden");
  
  // Filter for matching items (limit to 5 autocomplete results)
  const matches = toilets.filter(t => 
    t.name.toLowerCase().includes(query) || 
    t.address.toLowerCase().includes(query)
  ).slice(0, 5);
  
  if (matches.length === 0) {
    dropdown.innerHTML = '<div class="autocomplete-item"><span class="autocomplete-name" style="color:var(--text-muted);">검색 결과가 없습니다</span></div>';
  } else {
    dropdown.innerHTML = matches.map(toilet => `
      <div class="autocomplete-item" onclick="selectAutocomplete('${toilet.id}')">
        <span class="autocomplete-name">${toilet.name}</span>
        <span class="autocomplete-address">${toilet.address}</span>
      </div>
    `).join('');
  }
  
  dropdown.classList.remove("hidden");
}

window.selectAutocomplete = function(id) {
  document.getElementById("search-results").classList.add("hidden");
  selectAndShowToilet(id);
};

// ==========================================================================
// 4. RENDERING SIDEBAR LIST
// ==========================================================================
function renderToiletList() {
  const container = document.getElementById("toilet-list-container");
  const filtered = getFilteredToilets();
  
  document.getElementById("list-count").innerText = filtered.length;
  
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-list-state">
        <i data-lucide="alert-circle"></i>
        <p>선택한 조건과 일치하는 화장실이 없습니다.<br>검색어나 필터 설정을 변경해 보세요.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }
  
  container.innerHTML = filtered.map(toilet => {
    const isKU = toilet.category === 'ku';
    const hasReviews = toilet.reviews && toilet.reviews.length > 0;
    
    return `
      <div class="toilet-card ${selectedToilet && selectedToilet.id === toilet.id ? 'active' : ''}" 
           id="card-${toilet.id}" onclick="selectAndShowToilet('${toilet.id}')">
        <div class="card-header-row">
          <h4 class="card-title">${toilet.name}</h4>
          ${isKU ? '<span class="card-ku-badge">고려대</span>' : ''}
        </div>
        <div class="card-rating-row">
          <i data-lucide="star" class="star-icon"></i>
          <span class="rating-val">${toilet.cleanlinessRating.toFixed(1)}</span>
          <span class="rating-count">(${toilet.reviews ? toilet.reviews.length : 0}개 리뷰)</span>
        </div>
        <div class="card-address">${toilet.address}</div>
        
        <div class="card-features-row">
          <span class="feature-pill ${toilet.opens24h ? 'active opens-24h' : ''}">
            <i data-lucide="clock"></i> 24H
          </span>
          <span class="feature-pill ${toilet.hasDisabled ? 'active' : ''}">
            <i data-lucide="accessibility"></i> 장애인
          </span>
          <span class="feature-pill ${toilet.hasToiletPaper ? 'active' : ''}">
            <i data-lucide="file-text"></i> 휴지
          </span>
          <span class="feature-pill ${toilet.hasBidet ? 'active' : ''}">
            <i data-lucide="sparkles"></i> 비데
          </span>
        </div>
      </div>
    `;
  }).join('');
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function highlightCardInSidebar(id) {
  // Remove active styling from all cards
  document.querySelectorAll(".toilet-card").forEach(card => card.classList.remove("active"));
  
  // Add active styling to clicked one
  const selectedCard = document.getElementById(`card-${id}`);
  if (selectedCard) {
    selectedCard.classList.add("active");
    selectedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ==========================================================================
// 5. TOILET DETAILS SLIDER (SIDEBAR)
// ==========================================================================
function showToiletDetails(toilet) {
  selectedToilet = toilet;
  highlightCardInSidebar(toilet.id);
  
  const detailPanel = document.getElementById("detail-panel");
  const contentContainer = document.getElementById("detail-content");
  
  const isKU = toilet.category === "ku";
  const labelClass = isKU ? "ku" : "seoul";
  const labelText = isKU ? "고려대 캠퍼스 시설" : "서울시 공중화장실";
  
  // Format stalls count
  const mc = toilet.stallsCount ? toilet.stallsCount.maleClosets : 0;
  const mu = toilet.stallsCount ? toilet.stallsCount.maleUrinals : 0;
  const fc = toilet.stallsCount ? toilet.stallsCount.femaleClosets : 0;
  
  // Star rating logic for stars display
  let starsHtml = "";
  const roundedRating = Math.round(toilet.cleanlinessRating);
  for (let i = 1; i <= 5; i++) {
    starsHtml += `<i data-lucide="star" class="${i <= roundedRating ? 'filled' : ''}"></i>`;
  }
  
  // Reviews markup
  let reviewsListHtml = "";
  if (toilet.reviews && toilet.reviews.length > 0) {
    reviewsListHtml = toilet.reviews.map(rev => {
      let revStars = "";
      for (let s = 1; s <= 5; s++) {
        if (s <= rev.rating) {
          revStars += '<i data-lucide="star" style="width:12px;height:12px;fill:#f59e0b;color:#f59e0b;"></i>';
        }
      }
      return `
        <div class="review-card">
          <div class="review-meta">
            <div class="review-author-rating">
              <span class="review-author">${rev.author}</span>
              <div class="review-stars">${revStars}</div>
            </div>
            <span class="review-date">${rev.date}</span>
          </div>
          <div class="review-text">${rev.text}</div>
        </div>
      `;
    }).join('');
  } else {
    reviewsListHtml = `<div class="no-reviews">아직 등록된 후기가 없습니다. 첫 리뷰를 작성해 보세요!</div>`;
  }
  
  contentContainer.innerHTML = `
    <!-- Detail Header -->
    <div class="detail-header">
      <div class="detail-category-row">
        <span class="detail-category-badge ${labelClass}">${labelText}</span>
        <button class="btn-text" onclick="panToCoordinates(${toilet.lat}, ${toilet.lng})">위치 찾기</button>
      </div>
      <h2 class="detail-title">${toilet.name}</h2>
      
      <div class="detail-rating-summary">
        <div class="detail-rating-stars">${starsHtml}</div>
        <span class="detail-rating-val">${toilet.cleanlinessRating.toFixed(1)}점</span>
        <span class="rating-count">(${toilet.reviews ? toilet.reviews.length : 0}개 리뷰)</span>
      </div>
    </div>
    
    <!-- Info List -->
    <div class="detail-section">
      <h4>기본 위치 정보</h4>
      <div class="detail-info-list">
        <div class="info-item">
          <i data-lucide="map-pin"></i>
          <span class="val">${toilet.address}</span>
        </div>
        <div class="info-item">
          <i data-lucide="compass"></i>
          <span class="val">위도: ${toilet.lat.toFixed(5)}, 경도: ${toilet.lng.toFixed(5)}</span>
        </div>
      </div>
    </div>
    
    <!-- Toilet Specifics (Stalls, Paper, Bidet) -->
    <div class="detail-section">
      <h4>화장실 스펙 및 특이사항</h4>
      <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:16px;">
        
        <!-- Stalls count display -->
        <div style="background-color:rgba(255,255,255,0.02); border:1px dashed var(--border-color); padding:12px; border-radius:10px;">
          <div style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:600; color:var(--text-primary); margin-bottom:8px;">
            <i data-lucide="layout-grid" style="width:16px;height:16px;color:var(--primary-crimson-light);"></i>
            <span>설치 칸 수 (Stalls Count)</span>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-secondary);">
            <span>남성 대변기: <strong>${mc}칸</strong></span>
            <span>남성 소변기: <strong>${mu}개</strong></span>
            <span>여성 대변기: <strong>${fc}칸</strong></span>
          </div>
        </div>

        <!-- Crowdsourcing Toggles -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <button class="btn btn-outline" style="padding:8px 10px; font-size:0.75rem;" onclick="toggleCrowdsourcedAttr('hasToiletPaper')">
            <i data-lucide="file-text" style="color:${toilet.hasToiletPaper ? 'var(--color-success)' : 'var(--text-muted)'};"></i>
            <span>휴지 상태: <strong>${toilet.hasToiletPaper ? '비치됨' : '없음(제보)'}</strong></span>
          </button>
          <button class="btn btn-outline" style="padding:8px 10px; font-size:0.75rem;" onclick="toggleCrowdsourcedAttr('hasBidet')">
            <i data-lucide="sparkles" style="color:${toilet.hasBidet ? 'var(--color-info)' : 'var(--text-muted)'};"></i>
            <span>비데 유무: <strong>${toilet.hasBidet ? '설치됨' : '없음(제보)'}</strong></span>
          </button>
        </div>
      </div>

      <!-- Description text -->
      <div class="detail-description">${toilet.description || '특이사항 팁이 아직 등록되지 않았습니다.'}</div>
    </div>
    
    <!-- Amenities Checklist -->
    <div class="detail-section">
      <h4>구비 안심/편의 시설</h4>
      <div class="amenities-grid">
        <div class="amenity-card ${toilet.opens24h ? 'active opens-24h' : ''}">
          <i data-lucide="clock"></i>
          <span>24시간 상시개방</span>
        </div>
        <div class="amenity-card ${toilet.hasDisabled ? 'active' : ''}">
          <i data-lucide="accessibility"></i>
          <span>장애인 화장실</span>
        </div>
        <div class="amenity-card ${toilet.hasDiaperTable ? 'active' : ''}">
          <i data-lucide="baby"></i>
          <span>기저귀 교환대</span>
        </div>
        <div class="amenity-card ${toilet.hasEmergencyBell ? 'active' : ''}">
          <i data-lucide="shield-alert"></i>
          <span>112 안심비상벨</span>
        </div>
      </div>
    </div>
    
    <!-- Reviews Section -->
    <div class="detail-section">
      <h4>이용자 위생/청결 평판 (${toilet.reviews ? toilet.reviews.length : 0})</h4>
      <div class="reviews-container">
        ${reviewsListHtml}
      </div>
    </div>
    
    <!-- Review Form -->
    <div class="detail-section" style="border-top:1px solid var(--border-color); padding-top:20px;">
      <h4>한줄 청결 후기 제보</h4>
      <div class="write-review-form">
        <div class="form-rating-selector">
          <span style="font-size:0.8rem; color:var(--text-secondary);">위생 점수 :</span>
          <div class="stars-rating-input-row" id="stars-rating-input">
            <i data-lucide="star" data-val="1" class="review-star-input active"></i>
            <i data-lucide="star" data-val="2" class="review-star-input active"></i>
            <i data-lucide="star" data-val="3" class="review-star-input active"></i>
            <i data-lucide="star" data-val="4" class="review-star-input active"></i>
            <i data-lucide="star" data-val="5" class="review-star-input active"></i>
          </div>
        </div>
        
        <div class="review-input-row">
          <input type="text" id="review-author" placeholder="닉네임" style="width: 80px; flex:none;">
          <input type="text" id="review-text" placeholder="화장실 한줄 평 및 청결 상태를 입력해 주세요..." required>
        </div>
        <button type="button" class="detail-submit-review-btn" onclick="submitReview()">후기 제출하기</button>
      </div>
    </div>
  `;
  
  detailPanel.classList.add("open");
  
  if (window.lucide) {
    window.lucide.createIcons();
  }
  
  // Set up rating selector interactions in the detail panel
  setupReviewStarInputListeners();
}

window.panToCoordinates = function(lat, lng) {
  map.setView([lat, lng], 17);
};

// Toggle crowdsourced features on the fly!
window.toggleCrowdsourcedAttr = function(attr) {
  if (!selectedToilet) return;
  
  selectedToilet[attr] = !selectedToilet[attr];
  saveDatabase();
  
  // Re-render components
  showToiletDetails(selectedToilet);
  renderToiletList();
  updateMapMarkers();
  updateStatsDashboard();
};

// Stars interactive selector inside detail panel review form
function setupReviewStarInputListeners() {
  const stars = document.querySelectorAll(".review-star-input");
  
  stars.forEach(star => {
    star.addEventListener("click", () => {
      const val = parseInt(star.getAttribute("data-val"));
      activeRatingInput = val;
      
      // Update visual stars
      stars.forEach(s => {
        const sVal = parseInt(s.getAttribute("data-val"));
        if (sVal <= val) {
          s.classList.add("active");
        } else {
          s.classList.remove("active");
        }
      });
    });
    
    // Hover effects
    star.addEventListener("mouseover", () => {
      const val = parseInt(star.getAttribute("data-val"));
      stars.forEach(s => {
        const sVal = parseInt(s.getAttribute("data-val"));
        if (sVal <= val) {
          s.classList.add("hovered");
        } else {
          s.classList.remove("hovered");
        }
      });
    });
    
    star.addEventListener("mouseout", () => {
      stars.forEach(s => s.classList.remove("hovered"));
    });
  });
}

// ==========================================================================
// 6. REVIEW SUBMISSION
// ==========================================================================
window.submitReview = function() {
  const authorInput = document.getElementById("review-author");
  const textInput = document.getElementById("review-text");
  
  const author = authorInput.value.trim() || "익명";
  const text = textInput.value.trim();
  
  if (!text) {
    alert("화장실 청결 후기 텍스트를 입력해 주세요!");
    return;
  }
  
  const today = new Date().toISOString().split('T')[0];
  
  const newReview = {
    author: author,
    rating: activeRatingInput,
    date: today,
    text: text
  };
  
  // Add to active reviews list
  if (!selectedToilet.reviews) {
    selectedToilet.reviews = [];
  }
  selectedToilet.reviews.unshift(newReview);
  
  // Recalculate cleanliness average
  const total = selectedToilet.reviews.reduce((sum, rev) => sum + rev.rating, 0);
  selectedToilet.cleanlinessRating = total / selectedToilet.reviews.length;
  
  // Update data.js locally
  saveDatabase();
  
  // Reset review forms
  authorInput.value = "";
  textInput.value = "";
  activeRatingInput = 5;
  
  // Re-render
  showToiletDetails(selectedToilet);
  renderToiletList();
  updateMapMarkers();
  updateStatsDashboard();
};

// ==========================================================================
// 7. STATISTICS DASHBOARD (SVG CHART RENDERING)
// ==========================================================================
function updateStatsDashboard() {
  const total = toilets.length;
  const countKU = toilets.filter(t => t.category === "ku").length;
  const countSeoul = total - countKU;
  
  // 1. Total Toilets counts
  document.getElementById("stat-total-count").innerText = `${total}개`;
  document.getElementById("stat-total-count").nextElementSibling.innerText = `고려대 캠퍼스 주변 ${countKU}개 / 서울 주요 구역 ${countSeoul}개`;
  
  // 2. Average Cleanliness score
  const avg = toilets.reduce((sum, t) => sum + t.cleanlinessRating, 0) / total;
  document.getElementById("stat-avg-rating").innerText = `${avg.toFixed(2)}점`;
  
  // 3. 24h Opening Ratio
  const opens24 = toilets.filter(t => t.opens24h).length;
  const p24h = Math.round((opens24 / total) * 100);
  document.getElementById("stat-24h-percent").innerText = `${p24h}%`;
  document.getElementById("stat-24h-percent").nextElementSibling.innerText = `전체 중 ${opens24}개 화장실 상시개방`;
  
  // 4. SVG Ring Charts (Disabled, Emergency Bell, Diaper Table)
  const disabledCount = toilets.filter(t => t.hasDisabled).length;
  const disabledPercent = Math.round((disabledCount / total) * 100);
  renderDonutChart("chart-disabled-ring", disabledPercent, "#00E676"); // green
  
  const bellCount = toilets.filter(t => t.hasEmergencyBell).length;
  const bellPercent = Math.round((bellCount / total) * 100);
  renderDonutChart("chart-bell-ring", bellPercent, "#d81b60"); // crimson / pinkish red
  
  const diaperCount = toilets.filter(t => t.hasDiaperTable).length;
  const diaperPercent = Math.round((diaperCount / total) * 100);
  renderDonutChart("chart-diaper-ring", diaperPercent, "#f59e0b"); // gold / orange
  
  // 5. Render District Bar Charts
  const districtCounts = {};
  toilets.forEach(t => {
    districtCounts[t.district] = (districtCounts[t.district] || 0) + 1;
  });
  
  // Sort districts by counts descending
  const sortedDistricts = Object.entries(districtCounts).sort((a, b) => b[1] - a[1]);
  const maxCount = Math.max(...Object.values(districtCounts));
  
  const barsContainer = document.getElementById("chart-district-bars");
  barsContainer.innerHTML = sortedDistricts.map(([distName, count]) => {
    const widthPct = Math.round((count / maxCount) * 100);
    return `
      <div class="bar-row">
        <span class="bar-name">${distName}</span>
        <div class="bar-line-wrapper">
          <div class="bar-fill" style="width: 0%;" data-width="${widthPct}%"></div>
        </div>
        <span class="bar-val">${count}개</span>
      </div>
    `;
  }).join('');
  
  // Trigger bar transition animation after render
  setTimeout(() => {
    document.querySelectorAll(".bar-fill").forEach(fill => {
      fill.style.width = fill.getAttribute("data-width");
    });
  }, 100);
}

// Renders an animated SVG donut ring representing percentages
function renderDonutChart(containerId, percent, colorCode) {
  const container = document.getElementById(containerId);
  const strokeDash = `${percent}, 100`;
  
  container.innerHTML = `
    <svg viewBox="0 0 36 36" style="width: 100%; height: 100%;">
      <!-- Background Circle -->
      <path
        style="fill: none; stroke: rgba(255,255,255,0.06); stroke-width: 3.5;"
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
      />
      <!-- Colored percentage path -->
      <path
        style="fill: none; stroke: ${colorCode}; stroke-width: 3.5; stroke-dasharray: 0, 100; stroke-linecap: round; transition: stroke-dasharray 1.2s ease-out-in;"
        class="donut-value-ring"
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
      />
    </svg>
    <span class="donut-percentage-text">${percent}%</span>
  `;
  
  // Animate path stroke-dasharray
  setTimeout(() => {
    const ring = container.querySelector(".donut-value-ring");
    if (ring) ring.style.strokeDasharray = strokeDash;
  }, 100);
}

// ==========================================================================
// 8. ADD/REGISTER NEW TOILET FROM MAP DOUBLE CLICK
// ==========================================================================
function openRegisterModalFromCoords(lat, lng) {
  mapClickLatLng = { lat, lng };
  
  // Set latitude and longitude fields
  document.getElementById("reg-lat").value = lat;
  document.getElementById("reg-lng").value = lng;
  
  // Set default details
  document.getElementById("reg-name").value = "";
  document.getElementById("reg-address").value = "";
  
  // Prompt district selection based on coordinates approximation (default to 성북구)
  document.getElementById("reg-district").value = "성북구"; 
  document.getElementById("reg-category").value = isLatLngNearKU(lat, lng) ? "ku" : "seoul";
  
  // Clear checkboxes
  document.getElementById("reg-opens24h").checked = false;
  document.getElementById("reg-disabled").checked = false;
  document.getElementById("reg-diaper").checked = false;
  document.getElementById("reg-emergency").checked = false;
  document.getElementById("reg-toilet-paper").checked = true;
  document.getElementById("reg-bidet").checked = false;
  
  // Stalls counts defaults
  document.getElementById("reg-stalls-mc").value = 2;
  document.getElementById("reg-stalls-mu").value = 3;
  document.getElementById("reg-stalls-fc").value = 3;
  
  document.getElementById("reg-desc").value = "";
  
  // Open modal
  const registerModal = document.getElementById("modal-register");
  registerModal.classList.remove("hidden");
}

// Approximates if double-click coordinates are close to Anam campus
function isLatLngNearKU(lat, lng) {
  const kuLat = KU_CAMPUS_CENTER[0];
  const kuLng = KU_CAMPUS_CENTER[1];
  const distanceSq = Math.pow(lat - kuLat, 2) + Math.pow(lng - kuLng, 2);
  return distanceSq < 0.0001; // Approx 1km range
}

function handleRegisterFormSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById("reg-name").value.trim();
  const lat = parseFloat(document.getElementById("reg-lat").value);
  const lng = parseFloat(document.getElementById("reg-lng").value);
  const address = document.getElementById("reg-address").value.trim();
  const district = document.getElementById("reg-district").value;
  const category = document.getElementById("reg-category").value;
  
  const opens24h = document.getElementById("reg-opens24h").checked;
  const hasDisabled = document.getElementById("reg-disabled").checked;
  const hasDiaperTable = document.getElementById("reg-diaper").checked;
  const hasEmergencyBell = document.getElementById("reg-emergency").checked;
  const hasToiletPaper = document.getElementById("reg-toilet-paper").checked;
  const hasBidet = document.getElementById("reg-bidet").checked;
  
  const maleClosets = parseInt(document.getElementById("reg-stalls-mc").value) || 0;
  const maleUrinals = parseInt(document.getElementById("reg-stalls-mu").value) || 0;
  const femaleClosets = parseInt(document.getElementById("reg-stalls-fc").value) || 0;
  
  const description = document.getElementById("reg-desc").value.trim();
  
  const newToilet = {
    id: `user-added-${Date.now()}`,
    name,
    lat,
    lng,
    address,
    district,
    category,
    opens24h,
    hasDisabled,
    hasDiaperTable,
    hasEmergencyBell,
    hasToiletPaper,
    hasBidet,
    stallsCount: { maleClosets, maleUrinals, femaleClosets },
    cleanlinessRating: 4.0, // Default start rating
    description,
    reviews: []
  };
  
  toilets.unshift(newToilet);
  saveDatabase();
  
  // Close modal
  document.getElementById("modal-register").classList.add("hidden");
  
  // Reset
  mapClickLatLng = null;
  
  // Re-render
  renderToiletList();
  updateMapMarkers();
  updateStatsDashboard();
  
  // Pan map to new toilet
  map.setView([lat, lng], 16);
  
  // Open the newly created toilet details
  showToiletDetails(newToilet);
}

// ==========================================================================
// 9. EVENT LISTENERS
// ==========================================================================
function initEventListeners() {
  // Search inputs
  document.getElementById("search-input").addEventListener("input", () => {
    handleSearchAutocomplete();
    renderToiletList();
    updateMapMarkers();
  });
  
  // Close autocomplete when clicking outside
  document.addEventListener("click", (e) => {
    const dropdown = document.getElementById("search-results");
    const searchSection = document.querySelector(".search-section");
    if (!searchSection.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });
  
  // Clear search button
  document.getElementById("search-clear").addEventListener("click", () => {
    const searchInput = document.getElementById("search-input");
    searchInput.value = "";
    searchInput.focus();
    document.getElementById("search-results").classList.add("hidden");
    document.getElementById("search-clear").classList.add("hidden");
    renderToiletList();
    updateMapMarkers();
  });
  
  // Filter panel expanding/collapsing
  document.getElementById("filter-header").addEventListener("click", () => {
    const filterSection = document.querySelector(".filter-section");
    filterSection.classList.toggle("expanded");
  });
  
  // Listeners on checkboxes/selects for dynamic updates
  const filterControls = [
    "filter-24h", "filter-disabled", "filter-diaper", "filter-emergency", 
    "filter-rating-select"
  ];
  filterControls.forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      updateActiveFiltersCount();
      renderToiletList();
      updateMapMarkers();
    });
  });
  
  // Category Radio buttons change
  document.querySelectorAll('input[name="filter-category"]').forEach(radio => {
    radio.addEventListener("change", () => {
      renderToiletList();
      updateMapMarkers();
    });
  });
  
  // KU Anam focus button click
  document.getElementById("btn-ku-focus").addEventListener("click", () => {
    focusKUAnamCampus();
  });

  // Floating KU shortcut click
  document.getElementById("floating-btn-ku").addEventListener("click", () => {
    focusKUAnamCampus();
  });
  
  // Statistics Modal opening
  document.getElementById("btn-stats").addEventListener("click", () => {
    updateStatsDashboard();
    document.getElementById("modal-stats").classList.remove("hidden");
  });

  // Register New Toilet manual opening
  document.getElementById("btn-add-toilet-manual").addEventListener("click", () => {
    // Open modal with KU Anam hospital coordinates as default
    openRegisterModalFromCoords(KU_CAMPUS_CENTER[0], KU_CAMPUS_CENTER[1]);
  });
  
  // Reset all filters button
  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    resetFilters();
  });
  
  // General Close buttons for Modals
  document.querySelectorAll(".modal-close, .modal-cancel").forEach(btn => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-modal");
      document.getElementById(modalId).classList.add("hidden");
    });
  });
  
  // Details sidebar slider closing
  document.getElementById("detail-close-btn").addEventListener("click", () => {
    document.getElementById("detail-panel").classList.remove("open");
    selectedToilet = null;
    document.querySelectorAll(".toilet-card").forEach(card => card.classList.remove("active"));
  });
  
  // Register Toilet form submit
  document.getElementById("register-toilet-form").addEventListener("submit", (e) => {
    handleRegisterFormSubmit(e);
  });
}

function focusKUAnamCampus() {
  map.setView(KU_CAMPUS_CENTER, 15);
  // Auto switch category pill to KU for best UI experience
  document.querySelector('input[name="filter-category"][value="ku"]').checked = true;
  renderToiletList();
  updateMapMarkers();
}

function updateActiveFiltersCount() {
  let count = 0;
  if (document.getElementById("filter-24h").checked) count++;
  if (document.getElementById("filter-disabled").checked) count++;
  if (document.getElementById("filter-diaper").checked) count++;
  if (document.getElementById("filter-emergency").checked) count++;
  if (parseFloat(document.getElementById("filter-rating-select").value) > 0) count++;
  
  const countBadge = document.getElementById("active-filter-count");
  const resetBtn = document.getElementById("btn-reset-filters");
  
  if (count > 0) {
    countBadge.innerText = count;
    countBadge.classList.add("active");
    resetBtn.classList.remove("hidden");
  } else {
    countBadge.innerText = 0;
    countBadge.classList.remove("active");
    resetBtn.classList.add("hidden");
  }
}

function resetFilters() {
  document.getElementById("filter-24h").checked = false;
  document.getElementById("filter-disabled").checked = false;
  document.getElementById("filter-diaper").checked = false;
  document.getElementById("filter-emergency").checked = false;
  document.getElementById("filter-rating-select").value = "0";
  document.querySelector('input[name="filter-category"][value="all"]').checked = true;
  
  updateActiveFiltersCount();
  renderToiletList();
  updateMapMarkers();
}
