// Configuration
const DAILY_CALORIE_TARGET = 2000;
const DAILY_PROTEIN_TARGET = 60; // grams
const DAILY_CARBS_TARGET = 250; // grams
const DAILY_FAT_TARGET = 65; // grams

// State
let currentAnalysis = null;
let dailyHistory = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadHistory();
    updateDailySummary();
    setupEventListeners();
});

function initializeApp() {
    // Set current date
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { month: 'long', day: 'numeric', weekday: 'short' };
    dateElement.textContent = today.toLocaleDateString('zh-CN', options);

    // Add SVG gradient for calorie ring
    const svg = document.querySelector('.ring-svg');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'calorieGradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('style', 'stop-color:#FF6B35;stop-opacity:1');

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('style', 'stop-color:#FFA07A;stop-opacity:1');

    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.insertBefore(defs, svg.firstChild);
}

function setupEventListeners() {
    // Camera button
    document.getElementById('cameraBtn').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });

    // Upload button
    document.getElementById('uploadBtn').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });

    // File input
    document.getElementById('fileInput').addEventListener('change', handleFileSelect);

    // Close analysis
    document.getElementById('closeAnalysis').addEventListener('click', closeAnalysis);

    // Add to history
    document.getElementById('addToHistory').addEventListener('click', addToHistory);

    // Clear history
    document.getElementById('clearHistory').addEventListener('click', clearHistory);

    // Click outside analysis to close
    document.getElementById('analysisSection').addEventListener('click', (e) => {
        if (e.target.id === 'analysisSection') {
            closeAnalysis();
        }
    });
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const imageData = e.target.result;
        displayPreview(imageData);
        analyzeFood(imageData);
    };
    reader.readAsDataURL(file);
}

function displayPreview(imageData) {
    const preview = document.getElementById('previewImage');
    preview.src = imageData;
    preview.style.display = 'block';
    document.querySelector('.camera-placeholder').style.display = 'none';
}

async function analyzeFood(imageData) {
    showLoading();

    try {
        // Use relative URL for API call (works both locally and on Vercel)
        const apiUrl = window.location.hostname === 'localhost'
            ? 'http://localhost:3000/api/analyze'
            : '/api/analyze';

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ image: imageData })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || '分析失败');
        }

        const analysis = await response.json();

        currentAnalysis = {
            ...analysis,
            image: imageData,
            timestamp: new Date().toISOString()
        };

        displayAnalysis(currentAnalysis);
    } catch (error) {
        console.error('Analysis error:', error);

        if (error.message.includes('Failed to fetch')) {
            alert('无法连接到服务器，请检查网络连接');
        } else {
            alert(error.message || '分析失败，请重试');
        }
    } finally {
        hideLoading();
    }
}

function displayAnalysis(analysis) {
    // Set image
    document.getElementById('analyzedImage').src = analysis.image;

    // Set food info
    document.getElementById('foodBadge').textContent = `${analysis.calories} 千卡`;
    document.getElementById('foodName').textContent = analysis.name;
    document.getElementById('foodDescription').textContent = analysis.description;

    // Set nutrition details
    document.getElementById('detailCalories').textContent = `${analysis.calories} 千卡`;
    document.getElementById('detailProtein').textContent = `${analysis.protein}g`;
    document.getElementById('detailCarbs').textContent = `${analysis.carbs}g`;
    document.getElementById('detailFat').textContent = `${analysis.fat}g`;

    // Set suggestion
    document.getElementById('suggestionText').textContent = analysis.suggestion;

    // Show analysis section
    document.getElementById('analysisSection').style.display = 'flex';
}

function closeAnalysis() {
    document.getElementById('analysisSection').style.display = 'none';
}

function addToHistory() {
    if (!currentAnalysis) return;

    // Add timestamp for display
    const now = new Date();
    const timeString = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

    const historyItem = {
        ...currentAnalysis,
        displayTime: timeString
    };

    dailyHistory.unshift(historyItem);
    saveHistory();
    updateHistoryDisplay();
    updateDailySummary();
    closeAnalysis();

    // Reset preview
    document.getElementById('previewImage').style.display = 'none';
    document.querySelector('.camera-placeholder').style.display = 'block';
    document.getElementById('fileInput').value = '';
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');

    if (dailyHistory.length === 0) {
        historyList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">🍽️</span>
                <p>还没有记录，开始拍照识别吧！</p>
            </div>
        `;
        return;
    }

    historyList.innerHTML = dailyHistory.map((item, index) => `
        <div class="history-item">
            <img src="${item.image}" alt="${item.name}" class="history-image">
            <div class="history-content">
                <div class="history-name">${item.name}</div>
                <div class="history-time">${item.displayTime}</div>
                <div class="history-nutrition">
                    <span><strong>${item.calories}</strong> 千卡</span>
                    <span><strong>${item.protein}g</strong> 蛋白质</span>
                </div>
            </div>
            <button class="btn-delete" onclick="deleteHistoryItem(${index})">🗑️</button>
        </div>
    `).join('');
}

function deleteHistoryItem(index) {
    dailyHistory.splice(index, 1);
    saveHistory();
    updateHistoryDisplay();
    updateDailySummary();
}

function clearHistory() {
    if (dailyHistory.length === 0) return;

    if (confirm('确定要清空今日所有记录吗？')) {
        dailyHistory = [];
        saveHistory();
        updateHistoryDisplay();
        updateDailySummary();
    }
}

function updateDailySummary() {
    // Calculate totals
    const totals = dailyHistory.reduce((acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fat: acc.fat + item.fat
    }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

    // Update calorie ring
    const caloriePercentage = Math.min((totals.calories / DAILY_CALORIE_TARGET) * 100, 100);
    const circumference = 534; // 2 * PI * 85
    const offset = circumference - (circumference * caloriePercentage / 100);

    document.getElementById('calorieRing').style.strokeDashoffset = offset;
    document.getElementById('totalCalories').textContent = Math.round(totals.calories);

    // Update macro bars
    const proteinPercentage = Math.min((totals.protein / DAILY_PROTEIN_TARGET) * 100, 100);
    const carbsPercentage = Math.min((totals.carbs / DAILY_CARBS_TARGET) * 100, 100);
    const fatPercentage = Math.min((totals.fat / DAILY_FAT_TARGET) * 100, 100);

    document.getElementById('proteinBar').style.width = `${proteinPercentage}%`;
    document.getElementById('carbsBar').style.width = `${carbsPercentage}%`;
    document.getElementById('fatBar').style.width = `${fatPercentage}%`;

    document.getElementById('proteinValue').textContent = `${totals.protein.toFixed(1)}g`;
    document.getElementById('carbsValue').textContent = `${totals.carbs.toFixed(1)}g`;
    document.getElementById('fatValue').textContent = `${totals.fat.toFixed(1)}g`;
}

function saveHistory() {
    const today = new Date().toDateString();
    localStorage.setItem('nutritionHistory', JSON.stringify({
        date: today,
        items: dailyHistory
    }));
}

function loadHistory() {
    const saved = localStorage.getItem('nutritionHistory');
    if (!saved) return;

    const data = JSON.parse(saved);
    const today = new Date().toDateString();

    // Only load if it's from today
    if (data.date === today) {
        dailyHistory = data.items;
        updateHistoryDisplay();
    } else {
        // Clear old data
        localStorage.removeItem('nutritionHistory');
    }
}

function showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

// Make deleteHistoryItem available globally
window.deleteHistoryItem = deleteHistoryItem;
