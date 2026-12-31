document.addEventListener('DOMContentLoaded', () => {
    const safeGetJSON = (key, fallback = null) => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    };

    const showToast = (message, type = 'success') => {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            container.setAttribute('aria-live', 'polite');
            document.body.appendChild(container);
        }
        const toast = document.createElement('div');
        toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`.trim();
        const icon = document.createElement('i');
        icon.className = type === 'error' ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-check';
        const span = document.createElement('span');
        span.textContent = message;
        toast.append(icon, span);
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 260);
        }, 3200);
    };

    window.BOS = { showToast, safeGetJSON };

    const getEnrolledCourses = () => {
        let list = safeGetJSON('enrolled_courses', []);
        if (!Array.isArray(list)) list = [];
        const legacy = safeGetJSON('enrolled_course', null);
        if (legacy && typeof legacy === 'object' && legacy.title) {
            const id = legacy.id || 'rabindra-sangeet';
            if (!list.some(c => c.id === id)) {
                list.push({
                    id,
                    title: legacy.title,
                    image: (typeof legacy.image === 'string' ? legacy.image.replace(/\.(jpg|png)$/i, '.webp') : 'images/course-rabindra.webp'),
                    completedModules: Array.isArray(legacy.completedModules) ? legacy.completedModules : []
                });
            }
            localStorage.removeItem('enrolled_course');
            localStorage.setItem('enrolled_courses', JSON.stringify(list));
        }
        return list;
    };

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

    // 2. Active state for nav links on scroll (only on pages with section anchors)
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    if (sections.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop - sectionHeight / 3) {
                    current = section.getAttribute('id');
                }
            });

            if (!current) return;
            navLinks.forEach(link => {
                const href = link.getAttribute('href') || '';
                link.classList.remove('active');
                if (href === `#${current}` || href.endsWith(`#${current}`)) {
                    link.classList.add('active');
                }
            });
        });
    }

    // 3. Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput.value) {
                showToast(`Thank you for subscribing with ${emailInput.value}!`);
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

    const setDropdownOpen = (isOpen) => {
        if (profileDropdown) profileDropdown.classList.toggle('active', isOpen);
        if (profileToggle) {
            profileToggle.classList.toggle('active', isOpen);
            profileToggle.setAttribute('aria-expanded', String(isOpen));
        }
    };

    const getRegisteredUsers = () => {
        const users = safeGetJSON('beatsofsouls_users', {});
        return (users && typeof users === 'object' && !Array.isArray(users)) ? users : {};
    };

    const generateSalt = () => {
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
            const bytes = new Uint8Array(16);
            window.crypto.getRandomValues(bytes);
            return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
        }
        return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
    };

    const hashPassword = async (salt, password) => {
        const input = `${salt}:${password}`;
        if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
            const data = new TextEncoder().encode(input);
            const buf = await window.crypto.subtle.digest('SHA-256', data);
            return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
        }
        // Fallback hash only for non-secure contexts (e.g. file://)
        let h1 = 0xdeadbeef;
        let h2 = 0x41c6ce57;
        for (let i = 0; i < input.length; i++) {
            const ch = input.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
    };

    // Ensure inline auth error element exists on every page
    let authErrorEl = document.getElementById('auth-error');
    if (authForm && !authErrorEl) {
        authErrorEl = document.createElement('p');
        authErrorEl.id = 'auth-error';
        authErrorEl.className = 'auth-error';
        authErrorEl.setAttribute('role', 'alert');
        authErrorEl.setAttribute('aria-live', 'assertive');
        authErrorEl.style.display = 'none';
        authForm.insertBefore(authErrorEl, authForm.firstChild);
    }

    const showAuthError = (msg) => {
        if (!authErrorEl) return;
        authErrorEl.textContent = msg;
        authErrorEl.style.display = 'block';
    };

    const clearAuthError = () => {
        if (!authErrorEl) return;
        authErrorEl.textContent = '';
        authErrorEl.style.display = 'none';
    };

    // Check auth state on load (clear any stale session not backed by a registered user)
    const checkAuthState = () => {
        const user = safeGetJSON('beatsofsouls_user');
        const users = getRegisteredUsers();
        const isRegistered = user && user.email && Boolean(users[user.email.toLowerCase()]);

        if (user && !isRegistered) {
            localStorage.removeItem('beatsofsouls_user');
        }

        if (isRegistered) {
            const record = users[user.email.toLowerCase()];
            if (authButtons) authButtons.style.display = 'none';
            if (userProfile) userProfile.style.display = 'flex';
            if (displayUserName) displayUserName.textContent = record.name || user.name || 'Student';
            if (dropdownName) dropdownName.textContent = record.name || user.name || 'Student';
            if (dropdownEmail) dropdownEmail.textContent = record.email || user.email;
        } else {
            if (authButtons) authButtons.style.display = 'flex';
            if (userProfile) userProfile.style.display = 'none';
            setDropdownOpen(false);
        }
    };
    checkAuthState();

    // Profile Dropdown Toggle
    if (profileToggle && profileDropdown) {
        profileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = !profileDropdown.classList.contains('active');
            setDropdownOpen(willOpen);
        });

        document.addEventListener('click', (e) => {
            if (userProfile && !userProfile.contains(e.target)) {
                setDropdownOpen(false);
            }
        });

        // Close dropdown when clicking a link inside it
        const dropdownLinks = profileDropdown.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', () => {
                setDropdownOpen(false);
            });
        });
    }

    // Logout
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('beatsofsouls_user');
            checkAuthState();
            setDropdownOpen(false);
            window.dispatchEvent(new CustomEvent('beatsofsouls:authchange'));
            showToast('You have been logged out.');
        });
    }

    const openModal = (loginMode = true) => {
        isLogin = loginMode;
        clearAuthError();
        updateModalContent();
        if (authModal) authModal.classList.add('active');
    };

    const closeModal = () => {
        if (authModal) authModal.classList.remove('active');
        if (authForm) authForm.reset();
        clearAuthError();
    };

    const updateModalContent = () => {
        const nameGroup = document.getElementById('name-group');
        const nameInput = document.getElementById('auth-name');
        const passwordInput = document.getElementById('auth-password');
        clearAuthError();

        if (isLogin) {
            modalTitle.textContent = 'Sign In';
            authSubmitBtn.textContent = 'Sign In';
            authSwitchText.textContent = "Don't have an account?";
            authSwitchBtn.textContent = 'Sign Up';
            if (nameGroup) nameGroup.style.display = 'none';
            if (nameInput) nameInput.required = false;
            if (passwordInput) {
                passwordInput.minLength = 1;
                passwordInput.placeholder = 'Enter your password';
                passwordInput.setAttribute('autocomplete', 'current-password');
            }
        } else {
            modalTitle.textContent = 'Create Account';
            authSubmitBtn.textContent = 'Sign Up';
            authSwitchText.textContent = 'Already have an account?';
            authSwitchBtn.textContent = 'Sign In';
            if (nameGroup) nameGroup.style.display = 'flex';
            if (nameInput) nameInput.required = true;
            if (passwordInput) {
                passwordInput.minLength = 6;
                passwordInput.placeholder = 'Create a password (min 6 chars)';
                passwordInput.setAttribute('autocomplete', 'new-password');
            }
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
        authForm.addEventListener('input', clearAuthError);

        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            clearAuthError();

            const nameInput = document.getElementById('auth-name');
            const emailInput = document.getElementById('auth-email');
            const passwordInput = document.getElementById('auth-password');

            const email = emailInput.value.trim();
            const normalizedEmail = email.toLowerCase();
            const password = passwordInput.value;
            const inputName = nameInput ? nameInput.value.trim() : '';

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showAuthError('Please enter a valid email address.');
                emailInput.focus();
                return;
            }

            const users = getRegisteredUsers();

            if (isLogin) {
                // Strict Sign In: require prior registration + matching password
                const existing = users[normalizedEmail];
                if (!existing) {
                    showAuthError('No account found with this email. Please sign up first.');
                    return;
                }

                const enteredHash = await hashPassword(existing.salt, password);
                if (enteredHash !== existing.passwordHash) {
                    showAuthError('Incorrect password. Please try again.');
                    passwordInput.value = '';
                    passwordInput.focus();
                    return;
                }

                localStorage.setItem('beatsofsouls_user', JSON.stringify({
                    name: existing.name,
                    email: existing.email
                }));

                closeModal();
                checkAuthState();
                window.dispatchEvent(new CustomEvent('beatsofsouls:authchange'));
                showToast(`Welcome back, ${existing.name}!`);
            } else {
                // Strict Sign Up: block duplicate email + enforce password length
                if (inputName.length < 2) {
                    showAuthError('Please enter your full name (at least 2 characters).');
                    if (nameInput) nameInput.focus();
                    return;
                }
                if (password.length < 6) {
                    showAuthError('Password must be at least 6 characters long.');
                    passwordInput.focus();
                    return;
                }
                if (users[normalizedEmail]) {
                    showAuthError('This email is already registered. Please sign in instead.');
                    return;
                }

                const salt = generateSalt();
                const passwordHash = await hashPassword(salt, password);
                users[normalizedEmail] = {
                    name: inputName,
                    email: email,
                    salt: salt,
                    passwordHash: passwordHash,
                    createdAt: new Date().toISOString()
                };
                localStorage.setItem('beatsofsouls_users', JSON.stringify(users));
                localStorage.setItem('beatsofsouls_user', JSON.stringify({
                    name: inputName,
                    email: email
                }));

                closeModal();
                checkAuthState();
                window.dispatchEvent(new CustomEvent('beatsofsouls:authchange'));
                showToast(`Account created! Welcome, ${inputName}.`);
            }
        });
    }

    // Keyboard-accessible course cards
    document.querySelectorAll('.course-card[data-href]').forEach(card => {
        const href = card.getAttribute('data-href');
        card.addEventListener('click', () => {
            window.location.href = href;
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.location.href = href;
            }
        });
    });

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

    // 6. Course Details Hydration, Course Filtering & Multi-Course Enrollment
    const courseFilterBtns = document.querySelectorAll('.course-filter-btn');
    const indexCourseCards = document.querySelectorAll('.course-grid .course-card[data-category]');
    if (courseFilterBtns.length > 0 && indexCourseCards.length > 0) {
        courseFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                courseFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-course-filter');
                indexCourseCards.forEach(card => {
                    const match = filter === 'all' || card.getAttribute('data-category') === filter;
                    card.style.display = match ? 'flex' : 'none';
                });
            });
        });
    }

    const enrollCourseBtn = document.getElementById('btn-enroll-course');
    const cdTitle = document.getElementById('cd-title');
    let activeCourse = null;

    if (cdTitle && window.BOS_DATA && Array.isArray(window.BOS_DATA.courses)) {
        const params = new URLSearchParams(window.location.search);
        const courseId = params.get('course') || 'rabindra-sangeet';
        activeCourse = window.BOS_DATA.courses.find(c => c.id === courseId) || window.BOS_DATA.courses[0];
        const maestro = (window.BOS_DATA.maestros && window.BOS_DATA.maestros[activeCourse.maestroId]) || null;

        document.title = `${activeCourse.title} | Beats Of Souls`;
        const headerEl = document.getElementById('cd-header');
        if (headerEl) {
            headerEl.style.background = `linear-gradient(rgba(11, 12, 16, 0.8), rgba(11, 12, 16, 0.95)), url('${activeCourse.image}') center/cover`;
        }
        const setText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };
        setText('cd-breadcrumb-current', activeCourse.title);
        setText('cd-eyebrow', activeCourse.subtitle);
        setText('cd-title', activeCourse.title);
        setText('cd-subtitle', activeCourse.heroSummary);
        setText('cd-hours', activeCourse.hours);
        setText('cd-level', activeCourse.level);
        setText('cd-description', activeCourse.description);
        setText('cd-price', `৳${Number(activeCourse.price).toLocaleString('en-US')}`);

        const syllabusEl = document.getElementById('cd-syllabus');
        if (syllabusEl && Array.isArray(activeCourse.modules)) {
            syllabusEl.textContent = '';
            activeCourse.modules.forEach(mod => {
                const li = document.createElement('li');
                li.className = 'cd-module-item';
                const strong = document.createElement('strong');
                strong.textContent = mod.title;
                const p = document.createElement('p');
                p.textContent = mod.desc;
                li.append(strong, p);
                syllabusEl.appendChild(li);
            });
        }

        const featuresEl = document.getElementById('cd-features');
        if (featuresEl && Array.isArray(activeCourse.features)) {
            featuresEl.textContent = '';
            activeCourse.features.forEach(feat => {
                const li = document.createElement('li');
                const icon = document.createElement('i');
                icon.className = 'fa-solid fa-check';
                li.append(icon, document.createTextNode(feat));
                featuresEl.appendChild(li);
            });
        }

        if (maestro) {
            const mImg = document.getElementById('cd-maestro-img');
            if (mImg) {
                mImg.src = maestro.image;
                mImg.alt = maestro.name;
            }
            setText('cd-maestro-name', maestro.name);
            setText('cd-maestro-role', maestro.role);
        }
    }

    const syncEnrollButton = () => {
        if (!enrollCourseBtn || !activeCourse) return;
        const enrolled = getEnrolledCourses().some(c => c.id === activeCourse.id);
        enrollCourseBtn.textContent = enrolled ? 'Go to Dashboard' : 'Enroll Now';
    };
    syncEnrollButton();

    if (enrollCourseBtn) {
        enrollCourseBtn.addEventListener('click', () => {
            const user = safeGetJSON('beatsofsouls_user');
            if (!user) {
                openModal(true);
                showToast('Please sign in to enroll in this course.');
                return;
            }
            const target = activeCourse || {
                id: 'rabindra-sangeet',
                title: 'Rabindra Sangeet Masterclass',
                image: 'images/course-rabindra.webp'
            };
            const list = getEnrolledCourses();
            if (!list.some(c => c.id === target.id)) {
                list.push({
                    id: target.id,
                    title: target.title,
                    image: target.image,
                    completedModules: []
                });
                localStorage.setItem('enrolled_courses', JSON.stringify(list));
            }
            window.location.href = 'dashboard.html#courses';
        });
    }
    // 7. Media Modal Logic
    const mediaModal = document.getElementById('media-modal');
    const mediaModalClose = document.getElementById('media-modal-close');
    const mediaContentContainer = document.getElementById('media-content-container');
    const mediaModalTitle = document.getElementById('media-modal-title');
    const mediaExternalLink = document.getElementById('media-external-link');
    const playTriggers = document.querySelectorAll('.play-preview-btn, .legend-watch-btn, .legend-media');
    let pauseAllHoverPreviews = () => {};

    const openMediaModal = (videoUrl, videoId, videoTitle) => {
        if (!mediaModal || !mediaContentContainer || !videoUrl) return;
        pauseAllHoverPreviews();
        if (mediaModalTitle) {
            mediaModalTitle.textContent = videoTitle || 'Video Tribute';
        }
        if (mediaExternalLink && videoId) {
            mediaExternalLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
            mediaExternalLink.style.display = 'inline-flex';
        } else if (mediaExternalLink) {
            mediaExternalLink.style.display = 'none';
        }
        const iframe = document.createElement('iframe');
        iframe.src = videoUrl;
        iframe.title = videoTitle || 'Video Player';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        mediaContentContainer.innerHTML = '';
        mediaContentContainer.appendChild(iframe);
        mediaModal.classList.add('active');
    };

    const closeMediaModal = () => {
        if (!mediaModal) return;
        mediaModal.classList.remove('active');
        if (mediaContentContainer) mediaContentContainer.innerHTML = '';
    };

    if (mediaModal && mediaContentContainer && playTriggers.length > 0) {
        playTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const card = trigger.closest('.legend-card');
                const videoUrl = trigger.getAttribute('data-video') || (card && card.getAttribute('data-video'));
                const videoId = (card && card.getAttribute('data-video-id')) || '';
                const videoTitle = (card && card.getAttribute('data-video-title')) || 'Video Tribute';
                openMediaModal(videoUrl, videoId, videoTitle);
            });
        });

        if (mediaModalClose) {
            mediaModalClose.addEventListener('click', closeMediaModal);
        }

        mediaModal.addEventListener('click', (e) => {
            if (e.target === mediaModal) closeMediaModal();
        });
    }

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (authModal && authModal.classList.contains('active')) closeModal();
            if (mediaModal && mediaModal.classList.contains('active')) closeMediaModal();
            if (assessmentModal && assessmentModal.classList.contains('active')) closeAssessmentModal();
            setDropdownOpen(false);
        }
    });

    // 7b. Free Vocal Assessment Booking Modal
    const assessmentModal = document.getElementById('assessment-modal');
    const assessmentOpenBtn = document.getElementById('btn-open-assessment');
    const assessmentCloseBtn = document.getElementById('assessment-modal-close');
    const assessmentForm = document.getElementById('assessment-form');
    const assessmentLastBooking = document.getElementById('assessment-last-booking');

    const closeAssessmentModal = () => {
        if (assessmentModal) assessmentModal.classList.remove('active');
    };

    const showLastAssessment = () => {
        if (!assessmentLastBooking) return;
        const bookings = safeGetJSON('beatsofsouls_assessments', []);
        if (Array.isArray(bookings) && bookings.length > 0) {
            const last = bookings[bookings.length - 1];
            assessmentLastBooking.textContent = `Last booking: ${last.interest} (${last.level}) — ${last.day} at ${last.slot} BST`;
            assessmentLastBooking.style.display = 'block';
        } else {
            assessmentLastBooking.style.display = 'none';
        }
    };

    if (assessmentOpenBtn && assessmentModal) {
        assessmentOpenBtn.addEventListener('click', () => {
            const user = safeGetJSON('beatsofsouls_user');
            if (user) {
                const nameInput = document.getElementById('assess-name');
                const emailInput = document.getElementById('assess-email');
                if (nameInput && !nameInput.value && user.name) nameInput.value = user.name;
                if (emailInput && !emailInput.value && user.email) emailInput.value = user.email;
            }
            showLastAssessment();
            assessmentModal.classList.add('active');
        });
    }
    if (assessmentCloseBtn) assessmentCloseBtn.addEventListener('click', closeAssessmentModal);
    if (assessmentModal) {
        assessmentModal.addEventListener('click', (e) => {
            if (e.target === assessmentModal) closeAssessmentModal();
        });
    }
    if (assessmentForm) {
        assessmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const booking = {
                name: document.getElementById('assess-name').value.trim(),
                email: document.getElementById('assess-email').value.trim(),
                interest: document.getElementById('assess-interest').value,
                level: document.getElementById('assess-level').value,
                day: document.getElementById('assess-day').value,
                slot: document.getElementById('assess-slot').value,
                createdAt: new Date().toISOString()
            };
            const list = safeGetJSON('beatsofsouls_assessments', []);
            const next = Array.isArray(list) ? list : [];
            next.push(booking);
            localStorage.setItem('beatsofsouls_assessments', JSON.stringify(next));
            closeAssessmentModal();
            showToast(`Booked! ${booking.interest} assessment on ${booking.day} at ${booking.slot} BST.`);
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
        const filterTimers = new WeakMap();

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                maestroCards.forEach(card => {
                    const prevTimer = filterTimers.get(card);
                    if (prevTimer) clearTimeout(prevTimer);

                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = '';
                        const timer = setTimeout(() => { card.style.opacity = '1'; }, 20);
                        filterTimers.set(card, timer);
                    } else {
                        card.style.display = 'none';
                        card.style.opacity = '0';
                    }
                });
            });
        });
    }
    // 10. Riyaz Studio — Virtual Tanpura (Plucked 4-string), Taal Metronome & Streak Timer
    const btnTanpuraToggle = document.getElementById('btn-tanpura-toggle');
    const tanpuraBtnText = document.getElementById('tanpura-btn-text');
    const tanpuraPitch = document.getElementById('tanpura-pitch');
    const tanpuraFirstString = document.getElementById('tanpura-first-string');
    const tanpuraSpeed = document.getElementById('tanpura-speed');
    const tanpuraSpeedVal = document.getElementById('tanpura-speed-val');
    const tanpuraVolume = document.getElementById('tanpura-volume');
    const stringDots = document.querySelectorAll('.string-dot');

    const btnTaalToggle = document.getElementById('btn-taal-toggle');
    const taalBtnText = document.getElementById('taal-btn-text');
    const taalSelect = document.getElementById('taal-select');
    const taalBpm = document.getElementById('taal-bpm');
    const taalBpmVal = document.getElementById('taal-bpm-val');
    const taalVolume = document.getElementById('taal-volume');
    const taalBeatsEl = document.getElementById('taal-beats');

    const streakEl = document.getElementById('riyaz-streak');
    const todayMinsEl = document.getElementById('riyaz-today-mins');
    const timerDisplayEl = document.getElementById('riyaz-timer-display');
    const btnTimerToggle = document.getElementById('btn-timer-toggle');
    const btnTimerReset = document.getElementById('btn-timer-reset');

    let sharedAudioCtx = null;
    const ensureAudioCtx = () => {
        if (!sharedAudioCtx) {
            sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (sharedAudioCtx.state === 'suspended') {
            sharedAudioCtx.resume();
        }
        return sharedAudioCtx;
    };

    // 10a. Real Practice Timer & Daily Streak
    const getDateKey = (offsetDays = 0) => {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };

    const loadRiyazStats = () => {
        const saved = safeGetJSON('beatsofsouls_riyaz', { streak: 0, lastDate: '', todayDate: getDateKey(), todaySeconds: 0 });
        const today = getDateKey();
        if (saved.todayDate !== today) {
            saved.todayDate = today;
            saved.todaySeconds = 0;
        }
        return saved;
    };

    const riyazStats = loadRiyazStats();
    let sessionSeconds = 0;
    let timerInterval = null;

    const formatMMSS = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const syncRiyazUI = () => {
        if (streakEl) streakEl.textContent = String(riyazStats.streak || 0);
        if (todayMinsEl) todayMinsEl.textContent = String(Math.floor((riyazStats.todaySeconds || 0) / 60));
        if (timerDisplayEl) timerDisplayEl.textContent = formatMMSS(sessionSeconds);
    };

    const recordPracticeSecond = () => {
        const today = getDateKey();
        if (riyazStats.todayDate !== today) {
            riyazStats.todayDate = today;
            riyazStats.todaySeconds = 0;
        }
        riyazStats.todaySeconds += 1;
        if (riyazStats.todaySeconds >= 10 && riyazStats.lastDate !== today) {
            const yesterday = getDateKey(-1);
            riyazStats.streak = (riyazStats.lastDate === yesterday) ? (riyazStats.streak + 1) : 1;
            riyazStats.lastDate = today;
        }
        localStorage.setItem('beatsofsouls_riyaz', JSON.stringify(riyazStats));
    };

    syncRiyazUI();

    if (btnTimerToggle) {
        btnTimerToggle.addEventListener('click', () => {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
                btnTimerToggle.querySelector('i').className = 'fa-solid fa-play';
                btnTimerToggle.querySelector('span').textContent = 'Resume Session';
            } else {
                timerInterval = setInterval(() => {
                    sessionSeconds += 1;
                    recordPracticeSecond();
                    syncRiyazUI();
                }, 1000);
                btnTimerToggle.querySelector('i').className = 'fa-solid fa-pause';
                btnTimerToggle.querySelector('span').textContent = 'Pause Session';
            }
        });
    }

    if (btnTimerReset) {
        btnTimerReset.addEventListener('click', () => {
            if (timerInterval) {
                clearInterval(timerInterval);
                timerInterval = null;
            }
            sessionSeconds = 0;
            if (btnTimerToggle) {
                btnTimerToggle.querySelector('i').className = 'fa-solid fa-play';
                btnTimerToggle.querySelector('span').textContent = 'Start Session';
            }
            syncRiyazUI();
        });
    }

    // 10b. Virtual Tanpura (12 keys + Pa/Ma/Ni + cyclic plucked envelope)
    if (btnTanpuraToggle) {
        const baseFrequencies = {
            'G': 98.00, 'G#': 103.83, 'A': 110.00, 'A#': 116.54, 'B': 123.47,
            'C': 130.81, 'C#': 138.59, 'D': 146.83, 'D#': 155.56,
            'E': 164.81, 'F': 174.61, 'F#': 185.00
        };
        const firstStringRatios = { 'Pa': 1.5, 'Ma': 4 / 3, 'Ni': 15 / 8 };
        let tanpuraTimer = null;
        let tanpuraRunning = false;
        let tanpuraStep = 0;

        const updateSpeedLabel = () => {
            if (!tanpuraSpeed || !tanpuraSpeedVal) return;
            const v = parseFloat(tanpuraSpeed.value);
            tanpuraSpeedVal.textContent = v < 0.95 ? 'Slow' : (v > 1.3 ? 'Fast' : 'Medium');
        };
        updateSpeedLabel();

        const syncStringLabels = () => {
            const firstLabel = tanpuraFirstString ? tanpuraFirstString.value : 'Pa';
            if (stringDots[0]) stringDots[0].textContent = firstLabel;
        };
        syncStringLabels();

        const pluckTanpuraString = (stringIndex) => {
            const ctx = ensureAudioCtx();
            const now = ctx.currentTime;
            const base = baseFrequencies[tanpuraPitch.value] || 130.81;
            const firstRatio = firstStringRatios[tanpuraFirstString ? tanpuraFirstString.value : 'Pa'] || 1.5;
            const freqs = [base * firstRatio, base * 2, base * 2, base];
            const freq = freqs[stringIndex];
            const vol = Math.max(0.01, parseFloat(tanpuraVolume.value)) * 0.22;
            const decay = stringIndex === 3 ? 3.8 : 2.9;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 6, now);
            filter.frequency.exponentialRampToValueAtTime(freq * 2, now + decay * 0.8);
            filter.Q.value = 3.2;

            const env = ctx.createGain();
            env.gain.setValueAtTime(0.0001, now);
            env.gain.linearRampToValueAtTime(vol, now + 0.04);
            env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

            const osc1 = ctx.createOscillator();
            osc1.type = 'sawtooth';
            osc1.frequency.value = freq;

            const osc2 = ctx.createOscillator();
            osc2.type = 'triangle';
            osc2.frequency.value = freq * 2.002;

            const g2 = ctx.createGain();
            g2.gain.value = 0.35;

            osc1.connect(filter);
            osc2.connect(g2);
            g2.connect(filter);
            filter.connect(env);
            env.connect(ctx.destination);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + decay + 0.05);
            osc2.stop(now + decay + 0.05);

            stringDots.forEach((dot, i) => dot.classList.toggle('is-plucked', i === stringIndex));
        };

        const scheduleNextPluck = () => {
            if (!tanpuraRunning) return;
            pluckTanpuraString(tanpuraStep % 4);
            const speed = parseFloat(tanpuraSpeed ? tanpuraSpeed.value : 1.1);
            const baseInterval = (tanpuraStep % 4 === 3) ? 1450 : 950;
            tanpuraStep += 1;
            tanpuraTimer = setTimeout(scheduleNextPluck, baseInterval / speed);
        };

        const stopTanpura = () => {
            tanpuraRunning = false;
            if (tanpuraTimer) {
                clearTimeout(tanpuraTimer);
                tanpuraTimer = null;
            }
            stringDots.forEach(dot => dot.classList.remove('is-plucked'));
            tanpuraBtnText.innerText = 'Start Tanpura';
            btnTanpuraToggle.style.background = 'var(--primary)';
            btnTanpuraToggle.querySelector('i').className = 'fa-solid fa-play';
        };

        const startTanpura = () => {
            ensureAudioCtx();
            tanpuraRunning = true;
            tanpuraStep = 0;
            scheduleNextPluck();
            tanpuraBtnText.innerText = 'Stop Tanpura';
            btnTanpuraToggle.style.background = '#e74c3c';
            btnTanpuraToggle.querySelector('i').className = 'fa-solid fa-stop';
        };

        btnTanpuraToggle.addEventListener('click', () => {
            if (tanpuraRunning) stopTanpura();
            else startTanpura();
        });
        if (tanpuraSpeed) tanpuraSpeed.addEventListener('input', updateSpeedLabel);
        if (tanpuraFirstString) tanpuraFirstString.addEventListener('change', syncStringLabels);
    }

    // 10c. Tabla / Taal Metronome
    if (btnTaalToggle && taalBeatsEl) {
        const TAALS = {
            teental: { beats: 16, sam: [0], tali: [4, 12], khali: [8] },
            kaharwa: { beats: 8, sam: [0], tali: [], khali: [4] },
            dadra:   { beats: 6, sam: [0], tali: [], khali: [3] },
            jhaptal: { beats: 10, sam: [0], tali: [2, 7], khali: [5] },
            ektaal:  { beats: 12, sam: [0], tali: [4, 8, 10], khali: [2, 6] }
        };
        let taalTimer = null;
        let taalRunning = false;
        let taalBeat = 0;

        const renderTaalDots = () => {
            const def = TAALS[taalSelect.value] || TAALS.teental;
            taalBeatsEl.textContent = '';
            for (let i = 0; i < def.beats; i++) {
                const dot = document.createElement('span');
                dot.className = 'beat-dot';
                if (def.sam.includes(i)) dot.classList.add('is-sam');
                else if (def.khali.includes(i)) dot.classList.add('is-khali');
                dot.textContent = String(i + 1);
                taalBeatsEl.appendChild(dot);
            }
        };
        renderTaalDots();

        const playTablaBeat = (kind) => {
            const ctx = ensureAudioCtx();
            const now = ctx.currentTime;
            const vol = Math.max(0.01, parseFloat(taalVolume.value)) * 0.45;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            if (kind === 'sam') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(195, now);
                osc.frequency.exponentialRampToValueAtTime(92, now + 0.16);
                gain.gain.setValueAtTime(vol * 1.15, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
            } else if (kind === 'tali') {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(290, now);
                osc.frequency.exponentialRampToValueAtTime(140, now + 0.1);
                gain.gain.setValueAtTime(vol * 0.85, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
            } else if (kind === 'khali') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(420, now);
                osc.frequency.exponentialRampToValueAtTime(300, now + 0.08);
                gain.gain.setValueAtTime(vol * 0.6, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
            } else {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.exponentialRampToValueAtTime(175, now + 0.06);
                gain.gain.setValueAtTime(vol * 0.45, now);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
            }

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.26);
        };

        const tickTaal = () => {
            if (!taalRunning) return;
            const def = TAALS[taalSelect.value] || TAALS.teental;
            const idx = taalBeat % def.beats;
            const kind = def.sam.includes(idx) ? 'sam' : def.tali.includes(idx) ? 'tali' : def.khali.includes(idx) ? 'khali' : 'normal';
            playTablaBeat(kind);
            taalBeatsEl.querySelectorAll('.beat-dot').forEach((d, i) => d.classList.toggle('is-active', i === idx));
            taalBeat += 1;
            const bpm = Math.max(50, Math.min(200, parseInt(taalBpm.value, 10) || 90));
            taalTimer = setTimeout(tickTaal, 60000 / bpm);
        };

        const stopTaal = () => {
            taalRunning = false;
            if (taalTimer) {
                clearTimeout(taalTimer);
                taalTimer = null;
            }
            taalBeatsEl.querySelectorAll('.beat-dot').forEach(d => d.classList.remove('is-active'));
            taalBtnText.innerText = 'Start Taal';
            btnTaalToggle.style.background = 'var(--primary)';
            btnTaalToggle.querySelector('i').className = 'fa-solid fa-play';
        };

        const startTaal = () => {
            ensureAudioCtx();
            taalRunning = true;
            taalBeat = 0;
            tickTaal();
            taalBtnText.innerText = 'Stop Taal';
            btnTaalToggle.style.background = '#e74c3c';
            btnTaalToggle.querySelector('i').className = 'fa-solid fa-stop';
        };

        btnTaalToggle.addEventListener('click', () => {
            if (taalRunning) stopTaal();
            else startTaal();
        });
        taalSelect.addEventListener('change', () => {
            taalBeat = 0;
            renderTaalDots();
        });
        taalBpm.addEventListener('input', () => {
            if (taalBpmVal) taalBpmVal.textContent = taalBpm.value;
        });
    }

    // 10d. Virtual Harmonium / Sargam Keyboard & Sur Ear-Training Quiz
    const harmoniumKeysEl = document.getElementById('harmonium-keys');
    const harmoniumReadout = document.getElementById('harmonium-readout');
    const btnSurQuiz = document.getElementById('btn-sur-quiz');
    const surQuizBar = document.getElementById('sur-quiz-bar');
    const surQuizPrompt = document.getElementById('sur-quiz-prompt');
    const surQuizScoreEl = document.getElementById('sur-quiz-score');
    const surQuizTotalEl = document.getElementById('sur-quiz-total');
    const btnSurReplay = document.getElementById('btn-sur-replay');
    const btnSurStop = document.getElementById('btn-sur-stop');

    if (harmoniumKeysEl) {
        const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
        const KEYS_DEF = [
            { semi: 0,  sargam: 'Sa',  full: 'Shuddha Shadaj',     type: 'white', kbd: 'a' },
            { semi: 1,  sargam: 'r',   full: 'Komal Rishabh',      type: 'black', kbd: 'w', pos: 0 },
            { semi: 2,  sargam: 'Re',  full: 'Shuddha Rishabh',    type: 'white', kbd: 's' },
            { semi: 3,  sargam: 'g',   full: 'Komal Gandhar',      type: 'black', kbd: 'e', pos: 1 },
            { semi: 4,  sargam: 'Ga',  full: 'Shuddha Gandhar',    type: 'white', kbd: 'd' },
            { semi: 5,  sargam: 'Ma',  full: 'Shuddha Madhyam',    type: 'white', kbd: 'f' },
            { semi: 6,  sargam: 'M',   full: 'Tivra Madhyam',      type: 'black', kbd: 't', pos: 3 },
            { semi: 7,  sargam: 'Pa',  full: 'Shuddha Pancham',    type: 'white', kbd: 'g' },
            { semi: 8,  sargam: 'd',   full: 'Komal Dhaivat',      type: 'black', kbd: 'y', pos: 4 },
            { semi: 9,  sargam: 'Dha', full: 'Shuddha Dhaivat',    type: 'white', kbd: 'h' },
            { semi: 10, sargam: 'n',   full: 'Komal Nishad',       type: 'black', kbd: 'u', pos: 5 },
            { semi: 11, sargam: 'Ni',  full: 'Shuddha Nishad',     type: 'white', kbd: 'j' },
            { semi: 12, sargam: "Sa'", full: 'Taar Shadaj',        type: 'white', kbd: 'k' }
        ];
        const SA_BASE_HZ = {
            'G': 196.00, 'G#': 207.65, 'A': 220.00, 'A#': 233.08, 'B': 246.94,
            'C': 261.63, 'C#': 277.18, 'D': 293.66, 'D#': 311.13,
            'E': 329.63, 'F': 349.23, 'F#': 369.99
        };

        let quizActive = false;
        let quizTarget = null;
        let quizScore = 0;
        let quizTotal = 0;

        const getSaKey = () => (tanpuraPitch ? tanpuraPitch.value : 'C');
        const getNoteName = (semi) => {
            const baseIdx = NOTE_NAMES.indexOf(getSaKey());
            return NOTE_NAMES[(baseIdx + semi) % 12];
        };

        const playHarmoniumFreq = (freq, duration = 0.65) => {
            const ctx = ensureAudioCtx();
            const now = ctx.currentTime;

            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(freq * 4.5, now);
            filter.Q.value = 1.6;

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.18, now + 0.035);
            gain.gain.setValueAtTime(0.16, now + duration * 0.65);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

            const osc1 = ctx.createOscillator();
            osc1.type = 'sawtooth';
            osc1.frequency.value = freq;

            const osc2 = ctx.createOscillator();
            osc2.type = 'triangle';
            osc2.frequency.value = freq * 1.003;

            osc1.connect(filter);
            osc2.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc1.start(now);
            osc2.start(now);
            osc1.stop(now + duration + 0.04);
            osc2.stop(now + duration + 0.04);
        };

        const triggerKey = (def, btnEl, fromQuizCheck = true) => {
            const base = SA_BASE_HZ[getSaKey()] || 261.63;
            const freq = base * Math.pow(2, def.semi / 12);
            playHarmoniumFreq(freq);

            if (btnEl) {
                btnEl.classList.add('is-pressed');
                setTimeout(() => btnEl.classList.remove('is-pressed'), 260);
            }
            if (harmoniumReadout) {
                harmoniumReadout.textContent = `${def.sargam} (${getNoteName(def.semi)}) • ${def.full} • ${freq.toFixed(1)} Hz`;
            }

            if (quizActive && fromQuizCheck && quizTarget) {
                quizTotal += 1;
                if (def.semi === quizTarget.semi) {
                    quizScore += 1;
                    if (surQuizPrompt) surQuizPrompt.textContent = `Correct! That was ${quizTarget.sargam} (${quizTarget.full}). Playing next Sur...`;
                    showToast(`Spot on! ${quizTarget.sargam} (${quizTarget.full})`);
                } else {
                    if (surQuizPrompt) surQuizPrompt.textContent = `Almost! That was ${quizTarget.sargam} (${getNoteName(quizTarget.semi)}). Try the next Sur...`;
                    showToast(`It was ${quizTarget.sargam} (${getNoteName(quizTarget.semi)})`, 'error');
                }
                if (surQuizScoreEl) surQuizScoreEl.textContent = String(quizScore);
                if (surQuizTotalEl) surQuizTotalEl.textContent = String(quizTotal);
                setTimeout(() => { if (quizActive) nextQuizSur(); }, 950);
            }
        };

        const nextQuizSur = () => {
            const shuddhaPool = KEYS_DEF.filter(k => k.type === 'white');
            quizTarget = shuddhaPool[Math.floor(Math.random() * shuddhaPool.length)];
            const base = SA_BASE_HZ[getSaKey()] || 261.63;
            const freq = base * Math.pow(2, quizTarget.semi / 12);
            if (surQuizPrompt) surQuizPrompt.textContent = 'Listen carefully and click the matching Sur key (Shuddha keys).';
            playHarmoniumFreq(freq, 0.9);
        };

        const renderHarmonium = () => {
            harmoniumKeysEl.textContent = '';
            const whiteCount = 8;
            KEYS_DEF.forEach(def => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = def.type === 'black' ? 'h-key-black' : 'h-key-white';
                btn.setAttribute('data-kbd', def.kbd);
                btn.setAttribute('aria-label', `${def.sargam} (${getNoteName(def.semi)}) - ${def.full}`);
                if (def.type === 'black') {
                    const leftPct = ((def.pos + 1) / whiteCount) * 100 - 3.75;
                    btn.style.left = `${leftPct}%`;
                }
                const sSpan = document.createElement('span');
                sSpan.className = 'h-sargam';
                sSpan.textContent = def.sargam;
                const nSpan = document.createElement('span');
                nSpan.className = 'h-note';
                nSpan.textContent = getNoteName(def.semi);
                btn.append(sSpan, nSpan);
                btn.addEventListener('pointerdown', (e) => {
                    e.preventDefault();
                    triggerKey(def, btn);
                });
                harmoniumKeysEl.appendChild(btn);
            });
        };
        renderHarmonium();

        if (tanpuraPitch) {
            tanpuraPitch.addEventListener('change', renderHarmonium);
        }

        document.addEventListener('keydown', (e) => {
            if (e.repeat) return;
            const tag = (document.activeElement && document.activeElement.tagName) || '';
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
            const riyazSec = document.getElementById('riyaz');
            if (!riyazSec || riyazSec.style.display === 'none') return;
            const def = KEYS_DEF.find(k => k.kbd === e.key.toLowerCase());
            if (!def) return;
            const btn = harmoniumKeysEl.querySelector(`[data-kbd="${def.kbd}"]`);
            triggerKey(def, btn);
        });

        if (btnSurQuiz && surQuizBar) {
            btnSurQuiz.addEventListener('click', () => {
                quizActive = true;
                quizScore = 0;
                quizTotal = 0;
                if (surQuizScoreEl) surQuizScoreEl.textContent = '0';
                if (surQuizTotalEl) surQuizTotalEl.textContent = '0';
                surQuizBar.style.display = 'flex';
                nextQuizSur();
            });
        }
        if (btnSurReplay) {
            btnSurReplay.addEventListener('click', () => {
                if (!quizTarget) return;
                const base = SA_BASE_HZ[getSaKey()] || 261.63;
                playHarmoniumFreq(base * Math.pow(2, quizTarget.semi / 12), 0.9);
            });
        }
        if (btnSurStop && surQuizBar) {
            btnSurStop.addEventListener('click', () => {
                quizActive = false;
                quizTarget = null;
                surQuizBar.style.display = 'none';
            });
        }
    }
    // 11. Hover Video Logic for Legend Cards (Scoped Inside .legend-media)
    const ytPlayers = {};
    const hoverTimers = new WeakMap();

    const stopHoverPreview = (card, playerDivId, wrapper) => {
        card.classList.remove('is-previewing');
        const label = card.querySelector('.status-label');
        if (label) label.textContent = 'Preview';
        if (wrapper) wrapper.classList.remove('show');
        const prev = hoverTimers.get(card);
        if (prev) clearTimeout(prev);
        const timer = setTimeout(() => {
            if (ytPlayers[playerDivId] && typeof ytPlayers[playerDivId].pauseVideo === 'function') {
                ytPlayers[playerDivId].pauseVideo();
            }
        }, 420);
        hoverTimers.set(card, timer);
    };

    pauseAllHoverPreviews = () => {
        document.querySelectorAll('.legend-card').forEach((card, index) => {
            const wrapper = card.querySelector('.hover-video-wrapper');
            stopHoverPreview(card, 'yt-player-hover-' + index, wrapper);
        });
    };

    window.onYouTubeIframeAPIReady = function() {
        const hoverCards = document.querySelectorAll('.legend-card');
        hoverCards.forEach((card, index) => {
            const videoId = card.getAttribute('data-video-id');
            const wrapper = card.querySelector('.hover-video-wrapper');

            if (videoId && wrapper) {
                const playerDivId = 'yt-player-hover-' + index;
                wrapper.innerHTML = `<div id="${playerDivId}"></div>`;

                const playerVars = {
                    'autoplay': 0,
                    'controls': 0,
                    'mute': 1,
                    'loop': 1,
                    'playlist': videoId,
                    'rel': 0,
                    'playsinline': 1,
                    'disablekb': 1,
                    'fs': 0,
                    'iv_load_policy': 3
                };
                if (window.location.protocol.startsWith('http')) {
                    playerVars.origin = window.location.origin;
                }

                ytPlayers[playerDivId] = new YT.Player(playerDivId, {
                    videoId: videoId,
                    playerVars: playerVars,
                    events: {
                        'onReady': (event) => {
                            event.target.mute();
                        },
                        'onError': () => {
                            card.setAttribute('data-preview-disabled', 'true');
                            stopHoverPreview(card, playerDivId, wrapper);
                        }
                    }
                });

                card.addEventListener('mouseenter', () => {
                    if (card.getAttribute('data-preview-disabled') === 'true') return;
                    if (mediaModal && mediaModal.classList.contains('active')) return;
                    const prev = hoverTimers.get(card);
                    if (prev) clearTimeout(prev);
                    if (ytPlayers[playerDivId] && typeof ytPlayers[playerDivId].playVideo === 'function') {
                        ytPlayers[playerDivId].playVideo();
                        wrapper.classList.add('show');
                        card.classList.add('is-previewing');
                        const label = card.querySelector('.status-label');
                        if (label) label.textContent = 'Previewing';
                    }
                });

                card.addEventListener('mouseleave', () => {
                    stopHoverPreview(card, playerDivId, wrapper);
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


