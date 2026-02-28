document.addEventListener("DOMContentLoaded", () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved theme preference, otherwise use system preference
    const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme == "dark" || (!currentTheme && prefersDarkScheme.matches)) {
        document.body.setAttribute("data-theme", "dark");
        themeIcon.classList.replace('bx-moon', 'bx-sun');
    } else {
        document.body.setAttribute("data-theme", "light");
    }

    themeToggleBtn.addEventListener("click", () => {
        // Toggle theme
        let theme = document.body.getAttribute("data-theme");

        if (theme === "dark") {
            document.body.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
            // Switch icon to moon
            themeIcon.classList.replace('bx-sun', 'bx-moon');
        } else {
            document.body.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            // Switch icon to sun
            themeIcon.classList.replace('bx-moon', 'bx-sun');
        }
    });

    // Payment Buttons Logic
    const buttons = document.querySelectorAll('.neo-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', function () {
            if (this.id === 'upi-btn') {
                window.open('https://onlychai.neocities.org/support.html?name=SOUL&upi=amansha%40fam', '_blank');
            } else if (this.id === 'paypal-btn') {
                window.open('https://paypal.me/shabeerbt', '_blank');
            } else if (this.id === 'crypto-btn') {
                // Open the modal instead of the URI handler
                cryptoModal.classList.add('active');
            }
        });
    });

    // Crypto Modal Logic
    const cryptoModal = document.getElementById('crypto-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const copyBtn = document.getElementById('copy-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    const cryptoSelect = document.getElementById('crypto-select');
    const qrImg = document.getElementById('qr-img');
    const copyText = copyBtn.querySelector('.copy-text');

    // Wallet Addresses Data
    const cryptoData = {
        'btc': {
            address: 'bc1qe02plt802z7jvuhazdyy48qcukxz9u2gdwg2xa',
            img: 'crypto-qr/btc.png'
        },
        'eth': {
            address: '0xd3001bdb9492D31C7c6E9bc8E28773AE452785cd',
            img: 'crypto-qr/eth.png'
        },
        'sol': {
            address: 'HrY7GjVF8WU9bLzrJTEA7k9omU235FA7oNspdL6mWksZ',
            img: 'crypto-qr/sol.png'
        },
        'usdc': {
            address: '0xd3001bdb9492D31C7c6E9bc8E28773AE452785cd',
            img: 'crypto-qr/usdc.png'
        },
        'usdt': {
            address: '0xd3001bdb9492D31C7c6E9bc8E28773AE452785cd',
            img: 'crypto-qr/usdt.png'
        }
    };

    let currentWalletAddress = cryptoData['btc'].address;

    // Handle Dropdown Change
    cryptoSelect.addEventListener('change', function () {
        const selectedCrypto = this.value;
        const data = cryptoData[selectedCrypto];

        // Update Modal UI
        qrImg.src = data.img;
        copyText.textContent = data.address;
        currentWalletAddress = data.address;

        // Reset copy feedback if it's showing
        copyFeedback.classList.remove('show');
    });

    // Close Modal Logic
    closeModalBtn.addEventListener('click', () => {
        cryptoModal.classList.remove('active');
        copyFeedback.classList.remove('show'); // Reset copy text
    });

    // Close modal when clicking outside the content box
    cryptoModal.addEventListener('click', (e) => {
        if (e.target === cryptoModal) {
            cryptoModal.classList.remove('active');
            copyFeedback.classList.remove('show');
        }
    });

    // Copy to Clipboard Logic
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(currentWalletAddress);
            copyFeedback.classList.add('show');

            // Hide the "Copied!" message after 2.5 seconds
            setTimeout(() => {
                copyFeedback.classList.remove('show');
            }, 2500);
        } catch (err) {
            console.error('Failed to copy: ', err);
            copyFeedback.textContent = "Failed to copy";
            copyFeedback.style.color = "#ef4444";
            copyFeedback.classList.add('show');
        }
    });
});
