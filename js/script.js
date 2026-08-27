document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu close on click
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle && navToggle.checked) {
                navToggle.checked = false;
            }
        });
    });

    // 2. Active state for nav links on scroll
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 3. Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value) {
                alert(`Thank you for subscribing with ${emailInput.value}!`);
                emailInput.value = '';
            }
        });
    }

    // 4. Auth & Profile Logic
    const authButtons = document.getElementById('auth-buttons');
    const userProfile = document.getElementById('user-profile');
    const profileToggle = document.getElementById('profile-toggle');
    const profileDropdown = document.getElementById('profile-dropdown');
    const btnLogout = document.getElementById('btn-logout');
    const displayUserName = document.getElementById('display-user-name');
    const dropdownName = document.getElementById('dropdown-name');
    const dropdownEmail = document.getElementById('dropdown-email');

    const signInBtn = document.getElementById('btn-login-modal') || document.querySelector('.btn-signin');
    const enrollBtn = document.getElementById('btn-signup-modal') || document.querySelector('.btn-login');
    const authModal = document.getElementById('auth-modal');
    const modalClose = document.getElementById('modal-close');
    const authForm = document.getElementById('auth-form');
    const modalTitle = document.getElementById('modal-title');
    const authSubmitBtn = document.getElementById('auth-submit');
    const authSwitchText = document.getElementById('auth-switch-text');
    const authSwitchBtn = document.getElementById('auth-switch-btn');
    
    let isLogin = true;

    // Check auth state on load
    const checkAuthState = () => {
        const user = JSON.parse(localStorage.getItem('beatsofsouls_user'));
        if (user) {
            if (authButtons) authButtons.style.display = 'none';
            if (userProfile) userProfile.style.display = 'flex';
            if (displayUserName) displayUserName.textContent = user.name;
            if (dropdownName) dropdownName.textContent = user.name;
            if (dropdownEmail) dropdownEmail.textContent = user.email;
        } else {
            if (authButtons) authButtons.style.display = 'flex';
            if (userProfile) userProfile.style.display = 'none';
        }
    };
    checkAuthState();

    // Profile Dropdown Toggle
    if (profileToggle && profileDropdown) {
        profileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
            profileToggle.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (userProfile && !userProfile.contains(e.target)) {
                profileDropdown.classList.remove('active');
                profileToggle.classList.remove('active');
            }
        });

        // Close dropdown when clicking a link inside it
        const dropdownLinks = profileDropdown.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', () => {
                profileDropdown.classList.remove('active');
                profileToggle.classList.remove('active');
            });
        });
    }

    // Logout
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('beatsofsouls_user');
            checkAuthState();
            if (profileDropdown) profileDropdown.classList.remove('active');
            if (profileToggle) profileToggle.classList.remove('active');
        });
    }

    const openModal = (loginMode = true) => {
        isLogin = loginMode;
        updateModalContent();
        if (authModal) authModal.classList.add('active');
    };

    const closeModal = () => {
        if (authModal) authModal.classList.remove('active');
        if (authForm) authForm.reset();
    };

    const updateModalContent = () => {
        const nameGroup = document.getElementById('name-group');
        if (isLogin) {
            modalTitle.textContent = 'Sign In';
            authSubmitBtn.textContent = 'Sign In';
            authSwitchText.textContent = "Don't have an account?";
            authSwitchBtn.textContent = 'Sign Up';
            if (nameGroup) nameGroup.style.display = 'none';
        } else {
            modalTitle.textContent = 'Sign Up';
            authSubmitBtn.textContent = 'Sign Up';
            authSwitchText.textContent = 'Already have an account?';
            authSwitchBtn.textContent = 'Sign In';
            if (nameGroup) nameGroup.style.display = 'flex';
        }
    };

    if (signInBtn) signInBtn.addEventListener('click', () => openModal(true));
    if (enrollBtn) enrollBtn.addEventListener('click', () => openModal(false));
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (authModal) {
        authModal.addEventListener('click', (e) => {
            if (e.target === authModal) closeModal();
        });
    }
    if (authSwitchBtn) {
        authSwitchBtn.addEventListener('click', () => {
            isLogin = !isLogin;
            updateModalContent();
        });
    }

    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('auth-email').value;
            const inputName = document.getElementById('auth-name').value;
            let formattedName = 'Student';

            if (!isLogin && inputName.trim() !== '') {
                // If signing up and name provided, use it
                formattedName = inputName.trim();
            } else {
                // Fallback for signin if no name is available, just extract from email
                const emailName = email.split('@')[0];
                formattedName = emailName.charAt(0).toUpperCase() + emailName.slice(1);
            }
            
            localStorage.setItem('beatsofsouls_user', JSON.stringify({
                name: formattedName,
                email: email
            }));
            
            closeModal();
            checkAuthState();
        });
    }

    // 5. Read More Toggle
    const readMoreBtn = document.getElementById('read-more-btn');
    const moreText = document.getElementById('more-text');

    if (readMoreBtn && moreText) {
        readMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (moreText.style.display === 'none') {
                moreText.style.display = 'inline';
                readMoreBtn.innerHTML = 'Read less <i class="fa-solid fa-arrow-up"></i>';
            } else {
                moreText.style.display = 'none';
                readMoreBtn.innerHTML = 'Read more <i class="fa-solid fa-arrow-right"></i>';
            }
        });
    }

    // 6. Course Enrollment Logic
    const enrollCourseBtn = document.getElementById('btn-enroll-course');
    if (enrollCourseBtn) {
        enrollCourseBtn.addEventListener('click', () => {
            const user = localStorage.getItem('beatsofsouls_user');
            if (!user) {
                // If not logged in, open the modal
                openModal(true);
                return;
            }
            
            // Save mock enrollment to local storage
            localStorage.setItem('enrolled_course', JSON.stringify({
                title: 'Rabindra Sangeet Masterclass',
                progress: 0,
                image: 'images/course-rabindra.jpg'
            }));
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html#courses';
        });
    }
    // 7. Media Modal Logic
    const mediaModal = document.getElementById('media-modal');
    const mediaModalClose = document.getElementById('media-modal-close');
    const mediaContentContainer = document.getElementById('media-content-container');
    const playPreviewBtns = document.querySelectorAll('.play-preview-btn');

    if (mediaModal && playPreviewBtns.length > 0) {
        playPreviewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const videoUrl = btn.getAttribute('data-video');
                if (videoUrl) {
                    mediaContentContainer.innerHTML = `<iframe width="800" height="450" src="${videoUrl}" title="Video Player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="max-width: 100%; border: none; display: block;"></iframe>`;
                    mediaModal.style.display = 'flex';
                }
            });
        });

        const closeMediaModal = () => {
            mediaModal.style.display = 'none';
            mediaContentContainer.innerHTML = ''; // Stop video from playing
        };

        if (mediaModalClose) {
            mediaModalClose.addEventListener('click', closeMediaModal);
        }

        mediaModal.addEventListener('click', (e) => {
            if (e.target === mediaModal) closeMediaModal();
        });
    }
    // 8. Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-slide-up, .animate-scale-in');
    animatedElements.forEach(el => observer.observe(el));
    // 9. Maestro Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const maestroCards = document.querySelectorAll('.maestro-card');

    if (filterBtns.length > 0 && maestroCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'rgba(255,255,255,0.05)';
                    b.style.color = 'var(--text-main)';
                    b.style.border = '1px solid rgba(255,255,255,0.1)';
                });
                
                // Add active to clicked
                btn.classList.add('active');
                btn.style.background = 'var(--primary)';
                btn.style.color = '#0b0c10';
                btn.style.border = 'none';

                const filterValue = btn.getAttribute('data-filter');

                maestroCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        // Re-trigger animation if it was animated
                        setTimeout(() => card.style.opacity = '1', 50);
                    } else {
                        card.style.display = 'none';
                        card.style.opacity = '0';
                    }
                });
            });
        });
    }
    // 10. Riyaz Tools - Virtual Tanpura
    const btnTanpuraToggle = document.getElementById('btn-tanpura-toggle');
    const tanpuraBtnText = document.getElementById('tanpura-btn-text');
    const tanpuraPitch = document.getElementById('tanpura-pitch');
    const tanpuraVolume = document.getElementById('tanpura-volume');

    if (btnTanpuraToggle) {
        let audioCtx;
        let oscillators = [];
        let gainNode;
        let isPlaying = false;

        const baseFrequencies = {
            'C': 130.81,
            'C#': 138.59,
            'D': 146.83
        };

        const startTanpura = () => {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            gainNode = audioCtx.createGain();
            gainNode.gain.value = tanpuraVolume.value;
            gainNode.connect(audioCtx.destination);

            const baseFreq = baseFrequencies[tanpuraPitch.value];
            // Tanpura strings: Pa, Sa (high), Sa (high), Sa (low)
            const freqs = [baseFreq * 1.5, baseFreq * 2, baseFreq * 2, baseFreq];
            
            freqs.forEach((freq, index) => {
                const osc = audioCtx.createOscillator();
                osc.type = 'triangle'; // Gives a slightly buzzy tone
                osc.frequency.value = freq;
                
                // Add some subtle LFO for the "jawari" buzz effect
                const lfo = audioCtx.createOscillator();
                lfo.type = 'sine';
                lfo.frequency.value = 4 + index; // Slightly different rate for each string
                
                const lfoGain = audioCtx.createGain();
                lfoGain.gain.value = 0.5; // Depth of modulation
                
                lfo.connect(lfoGain);
                lfoGain.connect(osc.frequency);
                
                osc.connect(gainNode);
                
                lfo.start();
                osc.start();
                
                oscillators.push(osc);
                oscillators.push(lfo); // Keep track to stop later
            });

            isPlaying = true;
            tanpuraBtnText.innerText = 'Stop Tanpura';
            btnTanpuraToggle.style.background = '#e74c3c';
            btnTanpuraToggle.querySelector('i').className = 'fa-solid fa-stop';
        };

        const stopTanpura = () => {
            if (oscillators.length > 0) {
                oscillators.forEach(osc => {
                    try { osc.stop(); } catch(e) {}
                    osc.disconnect();
                });
                oscillators = [];
            }
            isPlaying = false;
            tanpuraBtnText.innerText = 'Start Tanpura';
            btnTanpuraToggle.style.background = 'var(--primary)';
            btnTanpuraToggle.querySelector('i').className = 'fa-solid fa-play';
        };

        btnTanpuraToggle.addEventListener('click', () => {
            if (isPlaying) {
                stopTanpura();
            } else {
                startTanpura();
            }
        });

        tanpuraVolume.addEventListener('input', (e) => {
            if (gainNode) {
                gainNode.gain.value = e.target.value;
            }
        });

        tanpuraPitch.addEventListener('change', () => {
            if (isPlaying) {
                stopTanpura();
                startTanpura();
            }
        });
    }
    // 11. Hover Video Logic for Legend Cards (Seamless YouTube Previews)
    let ytPlayers = {};
    window.onYouTubeIframeAPIReady = function() {
        const hoverCards = document.querySelectorAll('.legend-card');
        hoverCards.forEach((card, index) => {
            const videoId = card.getAttribute('data-video-id');
            const wrapper = card.querySelector('.hover-video-wrapper');
            
            if (videoId && wrapper) {
                const playerDivId = 'yt-player-hover-' + index;
                wrapper.innerHTML = `<div id="${playerDivId}"></div>`;
                
                ytPlayers[playerDivId] = new YT.Player(playerDivId, {
                    videoId: videoId,
                    playerVars: {
                        'autoplay': 0,
                        'controls': 0,
                        'mute': 1,
                        'loop': 1,
                        'playlist': videoId, // Required for looping
                        'modestbranding': 1,
                        'rel': 0,
                        'showinfo': 0,
                        'disablekb': 1,
                        'fs': 0,
                        'iv_load_policy': 3
                    },
                    events: {
                        'onReady': (event) => {
                            event.target.mute(); // Ensure it's muted so it can autoplay on hover
                        }
                    }
                });
                
                let hoverTimeout;
                card.addEventListener('mouseenter', () => {
                    clearTimeout(hoverTimeout);
                    if (ytPlayers[playerDivId] && typeof ytPlayers[playerDivId].playVideo === 'function') {
                        ytPlayers[playerDivId].playVideo();
                        wrapper.classList.add('show');
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    wrapper.classList.remove('show');
                    hoverTimeout = setTimeout(() => {
                        if (ytPlayers[playerDivId] && typeof ytPlayers[playerDivId].pauseVideo === 'function') {
                            ytPlayers[playerDivId].pauseVideo();
                        }
                    }, 500); // Wait for fade out transition before pausing
                });
            }
        });
    };

    // Dynamically inject YouTube IFrame API
    if (document.querySelectorAll('.legend-card[data-video-id]').length > 0) {
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        if (firstScriptTag) {
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
        } else {
            document.head.appendChild(tag);
        }
    }
});


