let count = 80;
let tool = 'sopa';

// Sesleri önceden yüklüyoruz ki gecikme yapmasın
const sounds = { 
    sopa: new Audio('assets/sopa.mp3'), 
    kivi: new Audio('assets/kivi.mp3'), 
    mus: new Audio('assets/mus.mp3'),
    final: new Audio('assets/final.mp3')
};

// Ses ayarları: Vuruş anında sesin tam gelmesi için baştaki boşlukları atlıyoruz
const soundOffsets = {
    sopa: 0.3, // Sopa sesini 0.1 saniye ileriden başlat (baştaki boşluğu keser)
    kivi: 0.6  // Kivi sesini 0.05 saniye ileriden başlat
};

// Tüm sesleri tarayıcıya "hazır ol" diye komut veriyoruz
Object.values(sounds).forEach(s => s.load());

document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tool = btn.dataset.tool;
        e.stopPropagation();
    };
});

document.body.onclick = (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.closest('#modal-box') || e.target.closest('.parchment-content')) return;
    if (count <= 0) return;
    
    if (tool === 'deniz') { 
        showDeniz(); 
        return; 
    }
    
    count--;
    document.getElementById('counter').innerText = count;
    
    const char = document.getElementById('main-character');
    char.classList.add('shake');
    setTimeout(() => char.classList.remove('shake'), 100); // Sarsıntıyı biraz hızlandırdım

    // SES TETİKLEME (HIZLANDIRILMIŞ)
    try {
        let currentSound;
        if (tool === 'sopa') currentSound = sounds.sopa;
        else if (tool === 'kivi') currentSound = sounds.kivi;

        if (currentSound) {
            currentSound.pause(); // Eğer çalmaya devam ediyorsa durdur
            currentSound.currentTime = soundOffsets[tool] || 0; // Baştaki boşluğu atla
            currentSound.play().catch(() => {});
            
            if (tool === 'kivi') {
                const stain = document.getElementById('kivi-stain');
                stain.style.display = 'block';
                setTimeout(() => stain.style.display = 'none', 800);
            }
        }
    } catch (err) { console.log("Ses hatası:", err); }
    
    checkSteps();
};

function showSpeech(txt) {
    const b = document.getElementById('speech-bubble');
    b.innerText = txt; b.classList.remove('hidden'); b.style.opacity = 1;
    setTimeout(() => b.style.opacity = 0, 2000);
}

function checkSteps() {
    const m = document.getElementById('mimic-overlay');
    if (count === 75) { m.innerText = '😔'; showSpeech("ÖZÜR DİLERİM"); }
    if (count === 60) { m.innerText = ''; showSpeech("BEN ÇOK DEĞİŞTİM"); }
    if (count === 49) {
        const ann = document.getElementById('special-announcement');
        ann.classList.remove('hidden'); 
        try { 
            sounds.mus.currentTime = 0;
            sounds.mus.play().catch(() => {}); 
        } catch(e){}
        setTimeout(() => ann.classList.add('hidden'), 10000);
    }
    if (count === 40) { m.innerText = '😢'; showSpeech("HEPİMİZİ ÇOK ÖZLEDİM"); }
    if (count === 30) m.innerText = '';
    if (count === 20) { m.innerText = '😵‍💫'; showSpeech("SİZİ HALA ÇOK SEVİYORUM"); }
    if (count === 0) showFinal();
}

function showDeniz() {
    const ov = document.getElementById('overlay');
    ov.classList.remove('hidden');
    document.getElementById('modal-box').classList.remove('hidden');
    document.getElementById('final-smile').classList.add('hidden');
    document.getElementById('final-smile').classList.remove('fade-in');
    document.getElementById('modal-text').innerText = "Onu denize mi atacaksın?";
    document.getElementById('modal-buttons').innerHTML = `
        <button onclick="closeModal()">Elinden tut ve kurtar</button>
        <button onclick="die()">Ölüme terk et</button>`;
}

function closeModal() { document.getElementById('overlay').classList.add('hidden'); }

function die() { 
    document.getElementById('modal-box').classList.add('hidden');
    const smile = document.getElementById('final-smile');
    smile.classList.remove('hidden');
    setTimeout(() => { smile.classList.add('fade-in'); }, 100);
    try {
        sounds.final.currentTime = 45; 
        sounds.final.play().catch(() => {});
    } catch(e){}
}

function showFinal() {
    document.getElementById('parchment-screen').classList.remove('hidden');
    document.getElementById('parchment-text').innerText = "Sizi hala çok seviyorum ve özlüyorum.\n– Kemo";
    document.getElementById('parchment-buttons').innerHTML = `
        <button onclick="hinc(1)">HINÇIMI ALAMADIM</button>
        <button onclick="hinc(2)">HINÇIMI ALDIM</button>`;
}

function hinc(type) {
    const t = document.getElementById('parchment-text');
    const b = document.getElementById('parchment-buttons');
    if (type === 1) { t.innerText = "VİCDANSIZ K*RT"; b.innerHTML = ""; setTimeout(() => location.reload(), 3000); }
    else { 
        t.innerText = "Sıfırdan yeni bir sayfa açmak istersen eğer aklında bulunsun ben hala aynı yerdeyim.";
        b.innerHTML = `<button onclick="finalMsg()">YENİ SAYFA AÇ</button>`;
    }
}

function finalMsg() {
    document.getElementById('parchment-text').innerText = "Engeli kaldırman yeterli, ben zaten fark ederim. :)";
    document.getElementById('parchment-buttons').innerHTML = "";
}