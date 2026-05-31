document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const scanBtn = document.getElementById('scan-btn');
    const sweep = document.querySelector('.sweep');
    const blip = document.getElementById('aether-blip');
    
    const scannerView = document.getElementById('scanner-view');
    const encounterView = document.getElementById('encounter-view');
    const fleeBtn = document.getElementById('flee-btn');
    
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const chatHistory = document.getElementById('chat-history');
    const captureBtn = document.getElementById('capture-btn');

    let affinityScore = 0; // Tracks how well the player is doing in conversation

    // Mock AI responses based on keywords
    const aiBrain = [
        { triggers: ['hello', 'hi', 'greetings'], response: "A greeting... curious. Most seek only to bind me. What do you want?" },
        { triggers: ['knowledge', 'learn', 'books', 'library', 'wisdom'], response: "Ah, you value the archives. The dust of millennia rests here. Are you a seeker of truth?", score: 20 },
        { triggers: ['fight', 'power', 'bind', 'catch', 'force'], response: "Hostility detected. My matrices shield against brute force. Try another approach.", score: -10 },
        { triggers: ['friend', 'ally', 'help', 'together'], response: "An alliance? The Aether network rarely forms bonds without mutual exchange. Show me your intellect.", score: 15 },
        { triggers: ['truth', 'yes', 'seeker'], response: "Then perhaps our frequencies align. I sense a resonance in your signal.", score: 30 }
    ];

    // Navigation logic
    function switchView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
    }

    // Scanning Logic
    scanBtn.addEventListener('click', () => {
        scanBtn.textContent = 'SCANNING...';
        scanBtn.style.pointerEvents = 'none';
        sweep.style.display = 'block'; // Start radar sweep

        // Simulate finding an Aether after 3 seconds
        setTimeout(() => {
            // Position blip randomly
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 80 + 20; // 20 to 100px from center
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            blip.style.transform = `translate(${x}px, ${y}px)`;
            blip.classList.remove('hidden');

            setTimeout(() => {
                switchView('encounter-view');
                resetScanner();
            }, 1500);

        }, 3000);
    });

    function resetScanner() {
        sweep.style.display = 'none';
        blip.classList.add('hidden');
        scanBtn.textContent = 'INITIATE SCAN';
        scanBtn.style.pointerEvents = 'all';
    }

    fleeBtn.addEventListener('click', () => {
        switchView('scanner-view');
        // Reset encounter state
        affinityScore = 0;
        chatHistory.innerHTML = `
            <div class="message system">Signal established. Entity is analyzing your intent...</div>
            <div class="message aether">Who awakens me from the archives? Speak your purpose.</div>
        `;
        captureBtn.classList.add('hidden');
    });

    // Chat Logic
    function appendMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.textContent = text;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function processAiResponse(userInput) {
        let bestMatch = aiBrain.find(rule => 
            rule.triggers.some(trigger => userInput.toLowerCase().includes(trigger))
        );

        setTimeout(() => {
            if (bestMatch) {
                appendMessage('aether', bestMatch.response);
                if (bestMatch.score) affinityScore += bestMatch.score;
            } else {
                appendMessage('aether', "Your input does not compute with my current parameters. Clarify your intent.");
            }

            // Check if ready to capture
            if (affinityScore >= 35) {
                setTimeout(() => {
                    appendMessage('system', 'WARNING: Entity synchronization threshold reached. Capture possible.');
                    captureBtn.classList.remove('hidden');
                }, 1000);
            }
        }, 800); // Simulate typing delay
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage('player', text);
        chatInput.value = '';
        processAiResponse(text);
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    captureBtn.addEventListener('click', () => {
        captureBtn.textContent = 'SYNCHRONIZING...';
        captureBtn.style.pointerEvents = 'none';
        
        // Simulate core visual change
        const core = document.querySelector('.core-orb');
        core.style.backgroundColor = '#00f0ff';
        core.style.boxShadow = '0 0 100px #00f0ff';
        
        setTimeout(() => {
            alert('Aether Captured! It is now part of your Codex.');
            switchView('scanner-view');
            captureBtn.classList.add('hidden');
            captureBtn.textContent = 'ATTEMPT SYNCHRONIZATION';
            captureBtn.style.pointerEvents = 'all';
            core.style.backgroundColor = '#fff'; // reset
        }, 2000);
    });
});
