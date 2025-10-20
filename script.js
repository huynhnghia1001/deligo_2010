// Try to play music as early as possible
(function () {
    const audio = document.createElement('audio');
    audio.id = 'backgroundMusic';
    audio.loop = true;
    audio.preload = 'auto';
    audio.autoplay = true;
    audio.src = 'nhac.mp3';
    audio.volume = 0.6;
    audio.muted = false;

    document.body.appendChild(audio);

    // Try to play immediately
    audio.play().catch(e => {
        console.log('Early play attempt failed:', e);
    });
})();

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing app...');

    // DOM Elements
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    const giftBox = document.getElementById('giftBox');
    const messageSection = document.getElementById('messageSection');
    const messageTitle = document.getElementById('messageTitle');
    const messageText = document.getElementById('messageText');
    const closeMessageBtn = document.getElementById('closeMessage');
    const musicToggleBtn = document.getElementById('musicToggle');
    const musicIcon = musicToggleBtn ? musicToggleBtn.querySelector('.music-icon') : null;
    const particlesContainer = document.getElementById('particles');

    // Music state
    let isMusicPlaying = false;

    // Check if elements exist
    if (!giftBox) {
        console.error('Gift box element not found!');
        return;
    }

    if (!messageSection) {
        console.error('Message section not found!');
        return;
    }

    console.log('All elements found, setting up event listeners...');

    // Target date: October 20, 2025
    const targetDate = new Date('2025-10-20T00:00:00').getTime();

    // Messages array - chủ đề Dev Team và công ty
    const messages = [
        {
            title: "💻 Chúc Mừng Từ Dev Team! 💻",
            text: "Chúc bạn luôn xinh đẹp, khỏe mạnh và hạnh phúc! Bạn là nguồn cảm hứng tuyệt vời cho đội ngũ Dev Team 2010_Deligo!"
        },
        {
            title: "🚗 Lời Chúc Đặc Biệt Từ Dev Team 🚗",
            text: "Chúc bạn có một ngày 20/10 thật vui vẻ và ý nghĩa! Cảm ơn bạn đã luôn tỏa sáng và mang lại niềm vui cho công ty!"
        },
        {
            title: "💻 Chúc Mừng Ngày Phụ Nữ! 💻",
            text: "Chúc bạn luôn thành công trong mọi việc và có cuộc sống hạnh phúc! Bạn xứng đáng nhận được những điều tốt đẹp nhất từ Dev Team!"
        },
        {
            title: "🚗 Ngày Đặc Biệt Của Phụ Nữ! 🚗",
            text: "Chúc bạn có một ngày tuyệt vời với nhiều niềm vui và tiếng cười! Bạn là một người phụ nữ tuyệt vời trong đội ngũ!"
        },
        {
            title: "💻 Chúc Mừng Từ Dev Team! 💻",
            text: "Chúc bạn luôn tự tin, mạnh mẽ và tỏa sáng! Bạn có thể làm được mọi thứ bạn muốn!"
        },
        {
            title: "🚗 Lời Chúc Từ Trái Tim Dev Team 🚗",
            text: "Chúc bạn có một ngày 20/10 đầy ý nghĩa! Cảm ơn bạn đã là một phần quan trọng trong hành trình phát triển của 2010_Deligo!"
        },
        {
            title: "💻 Chúc Mừng Ngày Đặc Biệt! 💻",
            text: "Chúc bạn luôn xinh đẹp, thông minh và thành công! Bạn là niềm tự hào của gia đình và công ty!"
        },
        {
            title: "🚗 Chúc Mừng Từ Đội Ngũ! 🚗",
            text: "Chúc bạn có một ngày tuyệt vời với nhiều niềm vui và hạnh phúc! Bạn xứng đáng nhận được tất cả những điều tốt đẹp từ Dev Team!"
        }
    ];

    // Countdown Timer
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            // If the date has passed, show celebration message
            if (countdownElements.days) countdownElements.days.textContent = '0';
            if (countdownElements.hours) countdownElements.hours.textContent = '0';
            if (countdownElements.minutes) countdownElements.minutes.textContent = '0';
            if (countdownElements.seconds) countdownElements.seconds.textContent = '0';

            // Show celebration effect
            showCelebrationEffect();
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (countdownElements.days) countdownElements.days.textContent = days;
        if (countdownElements.hours) countdownElements.hours.textContent = hours;
        if (countdownElements.minutes) countdownElements.minutes.textContent = minutes;
        if (countdownElements.seconds) countdownElements.seconds.textContent = seconds;
    }

    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    // Dev Team Gift Click Handler
    giftBox.addEventListener('click', function () {
        console.log('Dev Team gift clicked!');

        // Try to play music on first click
        playBackgroundMusic();

        // Smooth animation - gentle bounce
        this.style.transform = 'scale(0.98) translateY(2px)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);

        // Play click sound
        playClickSound();

        // Create dev team celebration effect
        createDevTeamCelebration();

        // Show floating message
        setTimeout(() => {
            showFloatingMessage();
        }, 300);
    });

    // Show Floating Message
    function showFloatingMessage() {
        console.log('Showing floating message...');
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        // Create floating message element
        const floatingMsg = document.createElement('div');
        floatingMsg.className = 'floating-message';
        floatingMsg.innerHTML = `
            <h3>${randomMessage.title}</h3>
            <p>${randomMessage.text}</p>
        `;

        document.body.appendChild(floatingMsg);

        // Remove after animation
        setTimeout(() => {
            floatingMsg.remove();
        }, 3000);

        console.log('Floating message displayed:', randomMessage.title);
    }

    // Create Dev Team Celebration Effect
    function createDevTeamCelebration() {
        // Create dev team effect
        createDevTeamEffect();

        // Create floating hearts
        createFloatingHearts();

        // Create celebration pop
        createCelebrationPop();
    }

    // Create Dev Team Effect
    function createDevTeamEffect() {
        const devIcon = document.createElement('div');
        devIcon.style.position = 'fixed';
        devIcon.style.top = '50%';
        devIcon.style.left = '50%';
        devIcon.style.transform = 'translate(-50%, -50%)';
        devIcon.style.fontSize = '3rem';
        devIcon.style.color = '#ff9a9e';
        devIcon.style.zIndex = '1000';
        devIcon.style.pointerEvents = 'none';
        devIcon.textContent = '🚗';

        document.body.appendChild(devIcon);

        // Animate dev icon
        const animation = devIcon.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 },
            { transform: 'translate(-50%, -50%) scale(1.5)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });

        animation.onfinish = () => {
            devIcon.remove();
        };
    }

    // Create Floating Hearts Effect
    function createFloatingHearts() {
        const hearts = ['💝', '🌸', '🎉', '✨', '💐', '🌺', '🎊', '🌟'];

        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.fontSize = '2rem';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.opacity = '0';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

            document.body.appendChild(heart);

            // Animate heart floating up
            const animation = heart.animate([
                {
                    transform: 'translateY(0) rotate(0deg) scale(0)',
                    opacity: 0
                },
                {
                    transform: 'translateY(-20px) rotate(10deg) scale(1)',
                    opacity: 1
                },
                {
                    transform: 'translateY(-100vh) rotate(360deg) scale(0.5)',
                    opacity: 0
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                delay: Math.random() * 1000
            });

            animation.onfinish = () => {
                heart.remove();
            };
        }
    }

    // Create Beautiful Sparkle Effect
    function createSparkleEffect() {
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'fixed';
            sparkle.style.width = '6px';
            sparkle.style.height = '6px';
            sparkle.style.backgroundColor = '#ffb3ba';
            sparkle.style.borderRadius = '50%';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.boxShadow = '0 0 10px #ffb3ba';

            document.body.appendChild(sparkle);

            // Animate sparkle
            const animation = sparkle.animate([
                {
                    transform: 'scale(0) rotate(0deg)',
                    opacity: 0
                },
                {
                    transform: 'scale(1.5) rotate(180deg)',
                    opacity: 1
                },
                {
                    transform: 'scale(0) rotate(360deg)',
                    opacity: 0
                }
            ], {
                duration: 2000,
                easing: 'ease-out',
                delay: Math.random() * 500
            });

            animation.onfinish = () => {
                sparkle.remove();
            };
        }
    }

    // Create Truck Horn Effect
    function createTruckHornEffect() {
        const horn = document.createElement('div');
        horn.style.position = 'fixed';
        horn.style.top = '50%';
        horn.style.left = '50%';
        horn.style.transform = 'translate(-50%, -50%)';
        horn.style.fontSize = '3rem';
        horn.style.color = '#ff6b6b';
        horn.style.zIndex = '1000';
        horn.style.pointerEvents = 'none';
        horn.textContent = '🚛';

        document.body.appendChild(horn);

        // Animate horn
        const animation = horn.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 },
            { transform: 'translate(-50%, -50%) scale(1.5)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });

        animation.onfinish = () => {
            horn.remove();
        };
    }

    // Create Road Dust Effect
    function createRoadDustEffect() {
        for (let i = 0; i < 20; i++) {
            const dust = document.createElement('div');
            dust.style.position = 'fixed';
            dust.style.width = '4px';
            dust.style.height = '4px';
            dust.style.backgroundColor = '#8B4513';
            dust.style.borderRadius = '50%';
            dust.style.left = '50%';
            dust.style.top = '70%';
            dust.style.pointerEvents = 'none';
            dust.style.zIndex = '1000';

            document.body.appendChild(dust);

            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 50 + Math.random() * 30;
            const endX = window.innerWidth / 2 + Math.cos(angle) * velocity;
            const endY = window.innerHeight * 0.7 + Math.sin(angle) * velocity;

            const animation = dust.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - window.innerWidth / 2}px, ${endY - window.innerHeight * 0.7}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => {
                dust.remove();
            };
        }
    }

    // Create Beautiful Celebration Pop Effect
    function createCelebrationPop() {
        const pop = document.createElement('div');
        pop.className = 'celebration-pop';
        pop.style.width = '120px';
        pop.style.height = '120px';
        pop.style.background = 'radial-gradient(circle, rgba(255,154,158,0.8) 0%, rgba(254,207,239,0.6) 50%, rgba(255,179,186,0.4) 100%)';
        pop.style.borderRadius = '50%';
        pop.style.position = 'fixed';
        pop.style.top = '50%';
        pop.style.left = '50%';
        pop.style.transform = 'translate(-50%, -50%) scale(0)';
        pop.style.zIndex = '1000';
        pop.style.pointerEvents = 'none';
        pop.style.boxShadow = '0 0 50px rgba(255, 154, 158, 0.5)';

        document.body.appendChild(pop);

        // Animate pop
        const animation = pop.animate([
            {
                transform: 'translate(-50%, -50%) scale(0)',
                opacity: 1
            },
            {
                transform: 'translate(-50%, -50%) scale(1.5)',
                opacity: 0.8
            },
            {
                transform: 'translate(-50%, -50%) scale(2.5)',
                opacity: 0
            }
        ], {
            duration: 1500,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        animation.onfinish = () => {
            pop.remove();
        };
    }

    // Close Message
    if (closeMessageBtn) {
        closeMessageBtn.addEventListener('click', function () {
            console.log('Closing message...');
            if (messageSection) messageSection.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close message when clicking outside
    window.addEventListener('click', function (event) {
        if (event.target === messageSection) {
            console.log('Closing message by clicking outside...');
            if (messageSection) messageSection.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Celebration Effects
    function triggerCelebrationEffects() {
        console.log('Triggering celebration effects...');
        // Create confetti burst
        createConfettiBurst();

        // Add smooth pulse effect instead of screen shake
        document.body.style.animation = 'smoothPulse 1s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1000);
    }

    // Create Beautiful Celebration Burst
    function createConfettiBurst() {
        // Create sparkle effect
        createSparkleEffect();

        // Create floating company logos
        createFloatingLogos();
    }

    // Create Floating Company Logos
    function createFloatingLogos() {
        const logos = ['🚗', '💻', '💝', '🌸', '🎉'];

        for (let i = 0; i < 8; i++) {
            const logo = document.createElement('div');
            logo.style.position = 'fixed';
            logo.style.fontSize = '1.5rem';
            logo.style.left = Math.random() * 100 + '%';
            logo.style.top = Math.random() * 100 + '%';
            logo.style.pointerEvents = 'none';
            logo.style.zIndex = '1000';
            logo.style.opacity = '0';
            logo.textContent = logos[Math.floor(Math.random() * logos.length)];

            document.body.appendChild(logo);

            // Animate logo floating
            const animation = logo.animate([
                {
                    transform: 'translateY(0) scale(0) rotate(0deg)',
                    opacity: 0
                },
                {
                    transform: 'translateY(-30px) scale(1.2) rotate(180deg)',
                    opacity: 1
                },
                {
                    transform: 'translateY(-60px) scale(0.8) rotate(360deg)',
                    opacity: 0
                }
            ], {
                duration: 2500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                delay: Math.random() * 800
            });

            animation.onfinish = () => {
                logo.remove();
            };
        }
    }

    // Create Particle Burst
    function createParticleBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.backgroundColor = '#ffd93d';
            particle.style.borderRadius = '50%';
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 100 + Math.random() * 50;
            const endX = centerX + Math.cos(angle) * velocity;
            const endY = centerY + Math.sin(angle) * velocity;

            const animation = particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.onfinish = () => {
                particle.remove();
            };
        }
    }

    // Background Particles
    function createBackgroundParticles() {
        if (!particlesContainer) return;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (3 + Math.random() * 3) + 's';

            particlesContainer.appendChild(particle);
        }
    }

    // Background Music Function - Force Play
    function playBackgroundMusic() {
        const audio = document.getElementById('backgroundMusic');
        if (!audio) return;

        // If already playing, don't restart
        if (isMusicPlaying && !audio.paused) return;

        // Unmute and set properties
        audio.muted = false;
        audio.volume = 0.6;
        audio.loop = true;
        audio.currentTime = 0; // Start from beginning

        // Force play with multiple attempts
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                isMusicPlaying = true;
                updateMusicButton();
                console.log('Music started successfully');
            }).catch(e => {
                console.log('Auto-play blocked, trying alternative method:', e);
                // Try alternative method
                setTimeout(() => {
                    audio.play().then(() => {
                        isMusicPlaying = true;
                        updateMusicButton();
                        console.log('Music started with alternative method');
                    }).catch(e2 => {
                        console.log('Alternative method also failed:', e2);
                    });
                }, 100);
            });
        }
    }

    function stopBackgroundMusic() {
        console.log('Stopping background music...');
        try {
            const audio = document.getElementById('backgroundMusic');
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
                audio.muted = true; // Mute the audio when stopping
            }
            isMusicPlaying = false;
            updateMusicButton();
            console.log('Music stopped successfully');
        } catch (error) {
            console.log('Stop music error:', error);
        }
    }

    // Check actual audio state
    function checkAudioState() {
        const audio = document.getElementById('backgroundMusic');
        if (audio) {
            const actuallyPlaying = !audio.paused && !audio.muted && audio.currentTime > 0;
            if (actuallyPlaying !== isMusicPlaying) {
                console.log('Audio state mismatch detected, correcting...');
                isMusicPlaying = actuallyPlaying;
                updateMusicButton();
            }
        }
    }

    // Update music button appearance
    function updateMusicButton() {
        if (!musicToggleBtn || !musicIcon) return;

        console.log('Updating music button, isMusicPlaying:', isMusicPlaying);

        if (isMusicPlaying) {
            musicIcon.textContent = '⏸️';
            musicToggleBtn.classList.add('playing');
        } else {
            musicIcon.textContent = '▶️';
            musicToggleBtn.classList.remove('playing');
        }
    }

    // Cheerful Music Function
    function playCheerfulMusic() {
        console.log('Playing cheerful music...');
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Cheerful melody - Happy Birthday style
            const melody = [
                { freq: 523, duration: 0.3 }, // C5
                { freq: 523, duration: 0.3 }, // C5
                { freq: 659, duration: 0.6 }, // E5
                { freq: 523, duration: 0.6 }, // C5
                { freq: 698, duration: 0.6 }, // F5
                { freq: 659, duration: 1.2 }, // E5

                { freq: 523, duration: 0.3 }, // C5
                { freq: 523, duration: 0.3 }, // C5
                { freq: 659, duration: 0.6 }, // E5
                { freq: 523, duration: 0.6 }, // C5
                { freq: 784, duration: 0.6 }, // G5
                { freq: 698, duration: 1.2 }, // F5

                { freq: 523, duration: 0.3 }, // C5
                { freq: 523, duration: 0.3 }, // C5
                { freq: 1047, duration: 0.6 }, // C6
                { freq: 784, duration: 0.6 }, // G5
                { freq: 698, duration: 0.6 }, // F5
                { freq: 659, duration: 1.2 }, // E5

                { freq: 880, duration: 0.3 }, // A5
                { freq: 880, duration: 0.3 }, // A5
                { freq: 784, duration: 0.6 }, // G5
                { freq: 698, duration: 0.6 }, // F5
                { freq: 659, duration: 1.2 } // E5
            ];

            let currentTime = audioContext.currentTime;

            melody.forEach((note, index) => {
                oscillator.frequency.setValueAtTime(note.freq, currentTime);
                gainNode.gain.setValueAtTime(0.1, currentTime);
                gainNode.gain.setValueAtTime(0.1, currentTime + note.duration - 0.1);
                gainNode.gain.setValueAtTime(0, currentTime + note.duration);
                currentTime += note.duration;
            });

            oscillator.start();
            oscillator.stop(currentTime);

            // Loop the melody
            setTimeout(() => {
                if (isMusicPlaying) {
                    playCheerfulMusic();
                }
            }, currentTime * 1000);

            isMusicPlaying = true;
            updateMusicButton();

        } catch (error) {
            console.log('Web Audio API not supported:', error);
        }
    }


    // Music toggle button event listener
    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();

            console.log('Music button clicked, current state:', isMusicPlaying);

            if (isMusicPlaying) {
                stopBackgroundMusic();
            } else {
                playBackgroundMusic();
            }
        });
    }

    // Click Sound Effect
    function playClickSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);

        } catch (error) {
            console.log('Click sound not available');
        }
    }

    // Celebration Effect for when countdown reaches zero
    function showCelebrationEffect() {
        // Create a big celebration
        createConfettiBurst();

        // Show special message
        setTimeout(() => {
            if (messageTitle) messageTitle.textContent = '🎉 Chúc Mừng Ngày 20/10 🎉';
            if (messageText) messageText.textContent = 'Hôm nay là ngày Phụ Nữ Việt Nam! Chúc tất cả các chị em có một ngày thật vui vẻ và hạnh phúc!';
            if (messageSection) messageSection.style.display = 'block';
        }, 1000);
    }

    // Add gentle glow animation instead of screen shake
    const style = document.createElement('style');
    style.textContent = `
        @keyframes gentleGlow {
            0%, 100% { 
                box-shadow: inset 0 0 0px rgba(255, 107, 107, 0);
            }
            50% { 
                box-shadow: inset 0 0 30px rgba(255, 107, 107, 0.2);
            }
        }
        
        @keyframes smoothPulse {
            0%, 100% { 
                transform: scale(1);
                filter: brightness(1);
            }
            50% { 
                transform: scale(1.02);
                filter: brightness(1.1);
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize the application
    console.log('Initializing application...');

    // Try to play music immediately when DOM is ready
    const audio = document.getElementById('backgroundMusic');
    if (audio) {
        audio.muted = false;
        audio.volume = 0.6;
        audio.loop = true;
        audio.play().then(() => {
            isMusicPlaying = true;
            updateMusicButton();
            console.log('Music started immediately on DOM ready');
        }).catch(e => {
            console.log('Immediate play failed, will try with timeouts:', e);
        });
    }

    // Create background particles
    createBackgroundParticles();

    // Auto-play music immediately with multiple attempts
    setTimeout(() => {
        playBackgroundMusic();
    }, 50);

    setTimeout(() => {
        playBackgroundMusic();
    }, 200);

    setTimeout(() => {
        playBackgroundMusic();
    }, 500);

    setTimeout(() => {
        playBackgroundMusic();
    }, 1000);

    setTimeout(() => {
        playBackgroundMusic();
    }, 2000);

    // Try again after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            playBackgroundMusic();
        }, 1000);
    });

    // Play on any user interaction (fallback) - but not on music button
    document.addEventListener('click', function (event) {
        if (event.target !== musicToggleBtn && !musicToggleBtn.contains(event.target)) {
            playBackgroundMusic();
        }
    });
    document.addEventListener('touchstart', function (event) {
        if (event.target !== musicToggleBtn && !musicToggleBtn.contains(event.target)) {
            playBackgroundMusic();
        }
    });
    document.addEventListener('keydown', function (event) {
        if (event.target !== musicToggleBtn && !musicToggleBtn.contains(event.target)) {
            playBackgroundMusic();
        }
    });
    document.addEventListener('mousemove', function (event) {
        if (event.target !== musicToggleBtn && !musicToggleBtn.contains(event.target)) {
            playBackgroundMusic();
        }
    });
    document.addEventListener('scroll', function (event) {
        playBackgroundMusic();
    });

    // Play when page becomes visible/focused
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !isMusicPlaying) {
            setTimeout(() => {
                playBackgroundMusic();
            }, 200);
        }
    });

    window.addEventListener('focus', () => {
        if (!isMusicPlaying) {
            setTimeout(() => {
                playBackgroundMusic();
            }, 200);
        }
    });

    // Initialize music button
    updateMusicButton();

    // Check audio state periodically
    setInterval(checkAudioState, 1000);

    // Add keyboard support
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && messageSection && messageSection.style.display === 'block') {
            messageSection.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Add touch support for mobile
    giftBox.addEventListener('touchstart', function (event) {
        event.preventDefault();
        this.click();
    });

    console.log('🎁 Ứng dụng chúc mừng 20/10 đã sẵn sàng! 🎁');
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function (event) {
    konamiCode.push(event.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Special easter egg effect
        console.log('Easter egg activated!');
        konamiCode = [];
    }
});