// Sample data with famous quotes from movies and games
const defaultQuotes = [
    {
        id: 1,
        chinese: "己所不欲，勿施于人",
        pinyin: "jǐ suǒ bù yù, wù shī yú rén",
        english: "Do not do to others what you do not want done to yourself",
        source: "Confucius (The Analects)"
    },
    {
        id: 2,
        chinese: "功夫不负有心人",
        pinyin: "gōng fu bù fù yǒu xīn rén",
        english: "Hard work pays off / Kung fu does not disappoint those who put their heart into it",
        source: "Kung Fu Panda"
    },
    {
        id: 3,
        chinese: "路漫漫其修远兮，吾将上下而求索",
        pinyin: "lù màn màn qí xiū yuǎn xī, wú jiāng shàng xià ér qiú suǒ",
        english: "The road ahead is long and far, I will search high and low",
        source: "Qu Yuan - Li Sao"
    },
    {
        id: 4,
        chinese: "千里之行，始于足下",
        pinyin: "qiān lǐ zhī xíng, shǐ yú zú xià",
        english: "A journey of a thousand miles begins with a single step",
        source: "Lao Tzu - Tao Te Ching"
    },
    {
        id: 5,
        chinese: "不入虎穴，焉得虎子",
        pinyin: "bù rù hǔ xué, yān dé hǔ zǐ",
        english: "Nothing ventured, nothing gained / If you don't enter the tiger's den, how can you get the cub?",
        source: "Chinese Proverb"
    }
];

// Basic character dictionary (can be expanded)
const charDictionary = {
    '己': { pinyin: 'jǐ', translation: 'self, oneself' },
    '所': { pinyin: 'suǒ', translation: 'place, that which' },
    '不': { pinyin: 'bù', translation: 'not, no' },
    '欲': { pinyin: 'yù', translation: 'desire, want' },
    '勿': { pinyin: 'wù', translation: 'do not' },
    '施': { pinyin: 'shī', translation: 'impose, carry out' },
    '于': { pinyin: 'yú', translation: 'to, at, in' },
    '人': { pinyin: 'rén', translation: 'person, people' },
    '功': { pinyin: 'gōng', translation: 'merit, achievement' },
    '夫': { pinyin: 'fu', translation: 'husband, man' },
    '负': { pinyin: 'fù', translation: 'bear, let down' },
    '有': { pinyin: 'yǒu', translation: 'have, there is' },
    '心': { pinyin: 'xīn', translation: 'heart, mind' },
    '路': { pinyin: 'lù', translation: 'road, path' },
    '漫': { pinyin: 'màn', translation: 'long, vast' },
    '其': { pinyin: 'qí', translation: 'his, its, that' },
    '修': { pinyin: 'xiū', translation: 'cultivate, repair' },
    '远': { pinyin: 'yuǎn', translation: 'far, distant' },
    '兮': { pinyin: 'xī', translation: '(classical particle)' },
    '吾': { pinyin: 'wú', translation: 'I, my' },
    '将': { pinyin: 'jiāng', translation: 'will, shall' },
    '上': { pinyin: 'shàng', translation: 'up, above' },
    '下': { pinyin: 'xià', translation: 'down, below' },
    '而': { pinyin: 'ér', translation: 'and, but' },
    '求': { pinyin: 'qiú', translation: 'seek, look for' },
    '索': { pinyin: 'suǒ', translation: 'search, demand' },
    '千': { pinyin: 'qiān', translation: 'thousand' },
    '里': { pinyin: 'lǐ', translation: 'mile, li (unit)' },
    '之': { pinyin: 'zhī', translation: '(possessive particle)' },
    '行': { pinyin: 'xíng', translation: 'walk, travel' },
    '始': { pinyin: 'shǐ', translation: 'begin, start' },
    '足': { pinyin: 'zú', translation: 'foot, sufficient' },
    '入': { pinyin: 'rù', translation: 'enter' },
    '虎': { pinyin: 'hǔ', translation: 'tiger' },
    '穴': { pinyin: 'xué', translation: 'hole, den' },
    '焉': { pinyin: 'yān', translation: 'how, where' },
    '得': { pinyin: 'dé', translation: 'get, obtain' },
    '子': { pinyin: 'zǐ', translation: 'child, son' }
};

// State management
let quotes = JSON.parse(localStorage.getItem('quotes')) || defaultQuotes;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentModalChar = null;

// DOM Elements
const quotesSection = document.getElementById('quotesSection');
const favoritesSection = document.getElementById('favoritesSection');
const quotesBtn = document.getElementById('quotesBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const quotesContainer = document.getElementById('quotesContainer');
const favoritesContainer = document.getElementById('favoritesContainer');
const addQuoteForm = document.getElementById('addQuoteForm');
const characterModal = document.getElementById('characterModal');
const modalCharacter = document.getElementById('modalCharacter');
const modalPinyin = document.getElementById('modalPinyin');
const modalTranslation = document.getElementById('modalTranslation');
const speakCharBtn = document.getElementById('speakCharBtn');
const addToFavCharBtn = document.getElementById('addToFavCharBtn');
const closeBtn = document.querySelector('.close-btn');

// Initialize app
function init() {
    renderQuotes();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    quotesBtn.addEventListener('click', () => switchSection('quotes'));
    favoritesBtn.addEventListener('click', () => switchSection('favorites'));

    // Add quote form
    addQuoteForm.addEventListener('submit', handleAddQuote);

    // Modal
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === characterModal) {
            closeModal();
        }
    });

    // Character modal buttons
    speakCharBtn.addEventListener('click', speakCurrentCharacter);
    addToFavCharBtn.addEventListener('click', addCurrentCharToFavorites);
}

// Switch between sections
function switchSection(section) {
    if (section === 'quotes') {
        quotesSection.classList.add('active');
        favoritesSection.classList.remove('active');
        quotesBtn.classList.add('active');
        favoritesBtn.classList.remove('active');
        renderQuotes();
    } else {
        favoritesSection.classList.add('active');
        quotesSection.classList.remove('active');
        favoritesBtn.classList.add('active');
        quotesBtn.classList.remove('active');
        renderFavorites();
    }
}

// Render quotes
function renderQuotes() {
    quotesContainer.innerHTML = '';
    
    quotes.forEach(quote => {
        const card = createQuoteCard(quote);
        quotesContainer.appendChild(card);
    });
}

// Create quote card
function createQuoteCard(quote) {
    const card = document.createElement('div');
    card.className = 'quote-card';
    
    const sourceBadge = document.createElement('div');
    sourceBadge.className = 'source-badge';
    sourceBadge.textContent = quote.source;
    
    const chineseText = document.createElement('div');
    chineseText.className = 'chinese-text';
    
    // Split Chinese text into individual characters
    for (let char of quote.chinese) {
        if (char.trim()) {
            const charSpan = document.createElement('span');
            charSpan.className = 'char';
            charSpan.textContent = char;
            charSpan.addEventListener('click', () => showCharacterModal(char));
            chineseText.appendChild(charSpan);
        } else {
            chineseText.appendChild(document.createTextNode(char));
        }
    }
    
    const pinyin = document.createElement('div');
    pinyin.className = 'pinyin';
    pinyin.textContent = quote.pinyin;
    
    const translation = document.createElement('div');
    translation.className = 'translation';
    translation.textContent = quote.english;
    
    const actions = document.createElement('div');
    actions.className = 'quote-actions';
    
    const speakBtn = document.createElement('button');
    speakBtn.className = 'btn-speak';
    speakBtn.textContent = '🔊 Listen';
    speakBtn.addEventListener('click', () => speakText(quote.chinese));
    
    const favBtn = document.createElement('button');
    favBtn.className = 'btn-fav';
    const isFav = favorites.some(f => f.type === 'quote' && f.id === quote.id);
    favBtn.textContent = isFav ? '⭐ In Favorites' : '⭐ Add to Favorites';
    if (isFav) favBtn.classList.add('active');
    favBtn.addEventListener('click', () => toggleQuoteFavorite(quote, favBtn));
    
    actions.appendChild(speakBtn);
    actions.appendChild(favBtn);
    
    card.appendChild(sourceBadge);
    card.appendChild(chineseText);
    card.appendChild(pinyin);
    card.appendChild(translation);
    card.appendChild(actions);
    
    return card;
}

// Show character modal
function showCharacterModal(char) {
    currentModalChar = char;
    const charData = charDictionary[char] || { pinyin: 'unknown', translation: 'Translation not available' };
    
    modalCharacter.textContent = char;
    modalPinyin.textContent = charData.pinyin;
    modalTranslation.textContent = charData.translation;
    
    characterModal.style.display = 'block';
    
    // Update favorite button state
    updateCharFavButton();
}

// Update character favorite button
function updateCharFavButton() {
    const isFav = favorites.some(f => f.type === 'char' && f.char === currentModalChar);
    addToFavCharBtn.textContent = isFav ? '⭐ In Favorites' : '⭐ Add to Favorites';
    if (isFav) {
        addToFavCharBtn.classList.add('active');
    } else {
        addToFavCharBtn.classList.remove('active');
    }
}

// Close modal
function closeModal() {
    characterModal.style.display = 'none';
    currentModalChar = null;
}

// Speak current character in modal
function speakCurrentCharacter() {
    if (currentModalChar) {
        speakText(currentModalChar);
    }
}

// Add current character to favorites
function addCurrentCharToFavorites() {
    if (!currentModalChar) return;
    
    const charData = charDictionary[currentModalChar] || { pinyin: 'unknown', translation: 'Translation not available' };
    
    const exists = favorites.some(f => f.type === 'char' && f.char === currentModalChar);
    
    if (!exists) {
        const favItem = {
            type: 'char',
            char: currentModalChar,
            pinyin: charData.pinyin,
            translation: charData.translation,
            addedAt: new Date().toISOString()
        };
        favorites.push(favItem);
        saveFavorites();
    }
    
    updateCharFavButton();
}

// Toggle quote favorite
function toggleQuoteFavorite(quote, btn) {
    const exists = favorites.some(f => f.type === 'quote' && f.id === quote.id);
    
    if (exists) {
        favorites = favorites.filter(f => !(f.type === 'quote' && f.id === quote.id));
        btn.textContent = '⭐ Add to Favorites';
        btn.classList.remove('active');
    } else {
        const favItem = {
            type: 'quote',
            id: quote.id,
            chinese: quote.chinese,
            pinyin: quote.pinyin,
            english: quote.english,
            source: quote.source,
            addedAt: new Date().toISOString()
        };
        favorites.push(favItem);
        btn.textContent = '⭐ In Favorites';
        btn.classList.add('active');
    }
    
    saveFavorites();
}

// Speak text using Web Speech API
function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'zh-CN';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    } else {
        alert('Sorry, your browser does not support text-to-speech.');
    }
}

// Handle add quote form
function handleAddQuote(e) {
    e.preventDefault();
    
    const chineseText = document.getElementById('chineseText').value.trim();
    const pinyinText = document.getElementById('pinyinText').value.trim();
    const englishText = document.getElementById('englishText').value.trim();
    const sourceText = document.getElementById('sourceText').value.trim();
    
    const newQuote = {
        id: Date.now(),
        chinese: chineseText,
        pinyin: pinyinText,
        english: englishText,
        source: sourceText
    };
    
    quotes.push(newQuote);
    saveQuotes();
    renderQuotes();
    
    // Clear form
    addQuoteForm.reset();
    
    alert('Quote added successfully!');
}

// Render favorites
function renderFavorites() {
    favoritesContainer.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="empty-state">
                <h3>No favorites yet!</h3>
                <p>Click the ⭐ button on quotes or characters to add them here.</p>
            </div>
        `;
        return;
    }
    
    favorites.forEach((fav, index) => {
        const item = document.createElement('div');
        item.className = 'favorite-item';
        
        if (fav.type === 'char') {
            item.innerHTML = `
                <button class="remove-fav" onclick="removeFavorite(${index})">&times;</button>
                <div class="char-display">${fav.char}</div>
                <div class="pinyin-display">${fav.pinyin}</div>
                <div class="translation-display">${fav.translation}</div>
            `;
        } else if (fav.type === 'quote') {
            item.innerHTML = `
                <button class="remove-fav" onclick="removeFavorite(${index})">&times;</button>
                <div class="char-display">${fav.chinese.substring(0, 10)}${fav.chinese.length > 10 ? '...' : ''}</div>
                <div class="pinyin-display">${fav.pinyin}</div>
                <div class="translation-display">${fav.english}</div>
                <div style="margin-top: 8px; font-size: 0.85em; color: #667eea;">${fav.source}</div>
            `;
        }
        
        favoritesContainer.appendChild(item);
    });
}

// Remove favorite
function removeFavorite(index) {
    favorites.splice(index, 1);
    saveFavorites();
    renderFavorites();
}

// Save quotes to localStorage
function saveQuotes() {
    localStorage.setItem('quotes', JSON.stringify(quotes));
}

// Save favorites to localStorage
function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Make removeFavorite globally accessible
window.removeFavorite = removeFavorite;

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
