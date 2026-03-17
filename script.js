/**
 * Text Alchemy - Core Logic v1.1
 */
const APP_VERSION = '1.1';


document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const inputArea = document.getElementById('input-area');
    const logoH1 = document.querySelector('.logo h1');
    if (logoH1) logoH1.innerHTML += ` <small style="font-size: 0.6rem; opacity: 0.5;">v${APP_VERSION}</small>`;

    const toolTitle = document.getElementById('tool-title');
    const toolDescription = document.getElementById('tool-description');
    const toolControls = document.getElementById('tool-controls');
    const copyBtn = document.getElementById('copy-btn');
    const navItems = document.querySelectorAll('.nav-item');
    const wordCountDisplay = document.getElementById('word-count');
    const charCountDisplay = document.getElementById('char-count');

    // --- State ---
    let currentTool = 'transmuter';

    // --- Tool Definitions ---
    const tools = {
        transmuter: {
            title: 'The Transmuter',
            description: 'Instant case conversion for your text.',
            controls: [
                { label: 'UPPERCASE', action: (str) => str.toUpperCase() },
                { label: 'lowercase', action: (str) => str.toLowerCase() },
                { label: 'Title Case', action: (str) => str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()) }
            ]
        },
        refiner: {
            title: 'The Refiner',
            description: 'Beautify and format messy JSON data.',
            controls: [
                {
                    label: 'Format JSON', action: (str) => {
                        if (!str.trim()) return 'Error: Input is empty';
                        try {
                            const parsed = JSON.parse(str);
                            return JSON.stringify(parsed, null, 4);
                        } catch (e) {
                            console.error('JSON Parse Error:', e);
                            return 'Error: ' + e.message;
                        }
                    }
                },
                {
                    label: 'Minify', action: (str) => {
                        if (!str.trim()) return 'Error: Input is empty';
                        try {
                            const parsed = JSON.parse(str);
                            return JSON.stringify(parsed);
                        } catch (e) {
                            console.error('JSON Minify Error:', e);
                            return 'Error: ' + e.message;
                        }
                    }
                }
            ]
        },
        purifier: {
            title: 'The Purifier',
            description: 'Clean up whitespace and duplicate lines.',
            controls: [
                { label: 'Trim Spaces', action: (str) => str.trim().replace(/\s+/g, ' ') },
                { label: 'Remove Empty Lines', action: (str) => str.split('\n').filter(line => line.trim() !== '').join('\n') },
                { label: 'Unique Lines', action: (str) => [...new Set(str.split('\n'))].join('\n') }
            ]
        },
        crypt: {
            title: 'The Crypt',
            description: 'Securely encode or decode Base64 strings.',
            controls: [
                { label: 'Base64 Encode', action: (str) => btoa(unescape(encodeURIComponent(str))) },
                {
                    label: 'Base64 Decode', action: (str) => {
                        try {
                            return decodeURIComponent(escape(atob(str)));
                        } catch (e) {
                            return 'Error: Invalid Base64 input';
                        }
                    }
                }
            ]
        }
    };

    // --- Functions ---

    const updateStats = () => {
        const text = inputArea.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        const chars = inputArea.value.length;

        wordCountDisplay.textContent = words;
        charCountDisplay.textContent = chars;
    };

    const injectControls = (toolId) => {
        toolControls.innerHTML = '';
        const tool = tools[toolId];

        tool.controls.forEach(control => {
            const btn = document.createElement('button');
            btn.className = 'tool-btn';
            btn.textContent = control.label;
            btn.addEventListener('click', () => {
                const result = control.action(inputArea.value);
                inputArea.value = result;
                updateStats();

                // Visual feedback
                btn.style.borderColor = 'var(--success)';
                btn.style.color = 'var(--success)';
                setTimeout(() => {
                    btn.style.borderColor = '';
                    btn.style.color = '';
                }, 1000);
            });
            toolControls.appendChild(btn);
        });
    };

    const switchTool = (toolId) => {
        currentTool = toolId;
        const tool = tools[toolId];

        // Update UI
        toolTitle.textContent = tool.title;
        toolDescription.textContent = tool.description;

        // Update Nav
        navItems.forEach(item => {
            item.classList.toggle('active', item.dataset.tool === toolId);
        });

        injectControls(toolId);

        // Animation trigger
        document.querySelector('.workspace').style.animation = 'none';
        void document.querySelector('.workspace').offsetWidth; // Trigger reflow
        document.querySelector('.workspace').style.animation = 'fadeIn 0.5s ease-out forwards';
    };

    // --- Event Listeners ---

    navItems.forEach(item => {
        item.addEventListener('click', () => switchTool(item.dataset.tool));
    });

    inputArea.addEventListener('input', updateStats);

    copyBtn.addEventListener('click', () => {
        if (!inputArea.value) return;

        navigator.clipboard.writeText(inputArea.value).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied! ✨';
            copyBtn.style.background = 'var(--success)';

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '';
            }, 2000);
        });
    });

    // --- Init ---
    injectControls('transmuter');
    updateStats();
});
