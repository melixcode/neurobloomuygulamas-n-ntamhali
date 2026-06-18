let currentRole = 'child';
let totalXP = 200; 
let currentBalloonSize = 70;

function selectRole(role) {
    currentRole = role;
    const avatar = document.getElementById('profile-avatar');
    const name = document.getElementById('profile-name');
    const roleTag = document.getElementById('profile-role-tag');
    const childFlow = document.getElementById('child-home-flow');
    const observerFlow = document.getElementById('observer-home-flow');
    const therapistZone = document.getElementById('therapist-only-zone');

    if (role === 'child') {
        avatar.innerText = '👶'; name.innerText = 'Süper Konuşmacı'; roleTag.innerText = 'Çocuk Modu';
        childFlow.classList.remove('hidden'); observerFlow.classList.add('hidden'); therapistZone.classList.add('hidden');
    } else if (role === 'parent') {
        avatar.innerText = '👪'; name.innerText = 'Merve Hanım (Ebeveyn)'; roleTag.innerText = 'Ebeveyn Takip Paneli';
        childFlow.classList.add('hidden'); observerFlow.classList.remove('hidden'); therapistZone.classList.add('hidden');
    } else if (role === 'therapist') {
        avatar.innerText = '🧑‍⚕️'; name.innerText = 'Uzm. Terapist Barış Bey'; roleTag.innerText = 'Klinik Terapist Paneli';
        childFlow.classList.add('hidden'); observerFlow.classList.remove('hidden'); therapistZone.classList.remove('hidden');
    }

    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('app-content').classList.remove('hidden');
    switchTab('home');
}

function switchTab(screenId) {
    const screens = ['profile', 'neurobot', 'home', 'progress', 'settings', 'more'];
    screens.forEach(s => {
        if(document.getElementById(`screen-${s}`)) document.getElementById(`screen-${s}`).classList.add('hidden');
        if(document.getElementById(`nav-${s}`)) {
            document.getElementById(`nav-${s}`).classList.remove('text-indigo-600');
            document.getElementById(`nav-${s}`).classList.add('text-gray-400');
        }
    });
    if(document.getElementById(`screen-${screenId}`)) {
        document.getElementById(`screen-${screenId}`).classList.remove('hidden');
        document.getElementById(`screen-${screenId}`).classList.add('animate-fade-in');
    }
    if(document.getElementById(`nav-${screenId}`)) {
        document.getElementById(`nav-${screenId}`).classList.remove('text-gray-400');
        document.getElementById(`nav-${screenId}`).classList.add('text-indigo-600');
    }
}

function buyAccessory(slot, emoji, cost) {
    if (totalXP >= cost) {
        totalXP -= cost;
        updateXPCounters();
        
        const slotElement = document.getElementById(`bot-${slot}`);
        if(slotElement) {
            slotElement.innerText = emoji;
            slotElement.classList.remove('hidden');
        }
        alert(`🎉 Harika! ${emoji} başarıyla alındı ve NeuroBot'a giydirildi!`);
    } else {
        alert("🔒 Yetersiz XP! Balon egzersizini tamamlayarak puan kazanmalısın.");
    }
}

function changeBalonTarget(modeName, targetText) {
    document.getElementById('balon-seviye-tag').innerText = `Mod: ${modeName.toUpperCase()}`;
    const balloon = document.getElementById('therapy-balloon');
    balloon.innerText = targetText;
    currentBalloonSize = 70;
    balloon.style.width = `${currentBalloonSize}px`;
    balloon.style.height = `${currentBalloonSize}px`;
}

function triggerSpeechDetection(isCorrect) {
    const balloon = document.getElementById('therapy-balloon');
    if (isCorrect) {
        currentBalloonSize += 25;
        balloon.style.width = `${currentBalloonSize}px`;
        balloon.style.height = `${currentBalloonSize}px`;
        totalXP += 15;
        updateXPCounters();

        if (currentBalloonSize >= 145) {
            alert("🎈健 Tebrikler! Balonu gökyüzüne uçurdun ve +25 Bonus XP kazandın!");
            currentBalloonSize = 70;
            balloon.style.width = `${currentBalloonSize}px`;
            balloon.style.height = `${currentBalloonSize}px`;
            totalXP += 25;
            updateXPCounters();
        }
    } else {
        alert("Güzel deneme! Dudaklarını biraz daha yuvarlayarak tekrar dene. ✨");
    }
}

function updateXPCounters() {
    if(document.getElementById('global-xp-counter')) document.getElementById('global-xp-counter').innerText = `${totalXP} XP`;
    if(document.getElementById('neurobot-xp-badge')) document.getElementById('neurobot-xp-badge').innerText = `${totalXP} XP`;
}

function initHardware() {
    const statusText = document.getElementById('hardware-status-text');
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
            statusText.innerText = "Durum: Canlı Kamera ve Mikrofon Aktif! 🟢";
            statusText.className = "z-10 bg-green-600 px-3 py-1 rounded-xl text-[10px] text-center w-full mt-auto";
            document.getElementById('video-placeholder').classList.add('hidden');
            document.getElementById('webcam').classList.remove('hidden');
            document.getElementById('webcam').srcObject = stream;
        })
        .catch(() => {
            statusText.innerText = "Hata: Cihaz izinleri reddedildi.";
            statusText.className = "z-10 bg-red-600 px-3 py-1 rounded-xl text-[10px] text-center w-full mt-auto";
        });
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const chatArea = document.getElementById('chat-area');
    if (input.value.trim() === "") return;
    chatArea.innerHTML += `<div class="bg-indigo-600 text-white p-2.5 rounded-2xl max-w-[85%] ml-auto rounded-tr-none text-right">${input.value}</div>`;
    setTimeout(() => {
        chatArea.innerHTML += `<div class="bg-white text-indigo-950 p-2.5 rounded-2xl max-w-[85%] rounded-tl-none shadow border border-purple-50">Harika gidiyorsun! 🌸</div>`;
        chatArea.scrollTop = chatArea.scrollHeight;
    }, 1000);
    input.value = "";
    chatArea.scrollTop = chatArea.scrollHeight;
}
