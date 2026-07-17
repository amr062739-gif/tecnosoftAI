// ===== SLIDER =====
        const slides = document.querySelectorAll('.slider-slide');
        const dots = document.querySelectorAll('.slider-dot');
        const prevBtn = document.getElementById('prevSlide');
        const nextBtn = document.getElementById('nextSlide');
        const counterEl = document.getElementById('slideCounter');
        const progressBar = document.getElementById('sliderProgressBar');
        let currentSlide = 0;
        const totalSlides = slides.length;
        let autoTimer;
        const delay = 4500;

        function goTo(idx) {
            const prev = currentSlide;
            currentSlide = ((idx % totalSlides) + totalSlides) % totalSlides;
            slides[prev].classList.remove('active');
            slides[currentSlide].classList.add('active');
            counterEl.textContent = String(currentSlide + 1).padStart(2, '0');
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
            resetProgress();
        }

        function resetProgress() {
            progressBar.classList.remove('running');
            progressBar.style.width = '0%';
            requestAnimationFrame(() => requestAnimationFrame(() => progressBar.classList.add('running')));
        }

        function startAuto() { autoTimer = setInterval(() => goTo(currentSlide + 1), delay); resetProgress(); }
        function resetAuto() { clearInterval(autoTimer); startAuto(); }

        nextBtn.addEventListener('click', () => { goTo(currentSlide + 1); resetAuto(); });
        prevBtn.addEventListener('click', () => { goTo(currentSlide - 1); resetAuto(); });
        dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.index); resetAuto(); }));

        // Pause on hover
        const sliderWrapper = document.querySelector('.slider-wrapper');
        sliderWrapper.addEventListener('mouseenter', () => { clearInterval(autoTimer); progressBar.classList.remove('running'); progressBar.style.width = '0%'; });
        sliderWrapper.addEventListener('mouseleave', startAuto);

        // Touch
        const viewport = document.getElementById('sliderViewport');
        let tx = 0;
        viewport.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, {passive:true});
        viewport.addEventListener('touchend', e => { const d = tx - e.changedTouches[0].screenX; if (Math.abs(d) > 50) { d > 0 ? goTo(currentSlide + 1) : goTo(currentSlide - 1); resetAuto(); } }, {passive:true});

        startAuto();

        // ===== MOBILE MENU =====
        const mBtn = document.getElementById('mobileMenuBtn'), mMenu = document.getElementById('mobileMenu');
        let mOpen = false;
        mBtn.addEventListener('click', () => { mOpen = !mOpen; mMenu.classList.toggle('hidden', !mOpen); });
        document.querySelectorAll('.mobile-link').forEach(a => a.addEventListener('click', () => { mOpen = false; mMenu.classList.add('hidden'); }));

        // ===== NAVBAR =====
        const nav = document.getElementById('navbar');
        window.addEventListener('scroll', () => { nav.style.borderBottom = scrollY > 50 ? '1px solid rgba(255,255,255,0.05)' : 'none'; nav.style.background = scrollY > 50 ? 'rgba(15,23,42,0.9)' : 'rgba(15,23,42,0.75)'; });

        // ===== REVEAL =====
        const obs = new IntersectionObserver(e => e.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); en.target.querySelectorAll('.progress-bar-fill').forEach(b => setTimeout(() => b.classList.add('animate'), 300)); } }), { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

        // ===== COUNTER =====
        const cObs = new IntersectionObserver(e => e.forEach(en => { if (en.isIntersecting) { const el = en.target, t = +el.dataset.target; if (!t) return; let c = 0; const inc = t / 60; const tm = setInterval(() => { c += inc; if (c >= t) { c = t; clearInterval(tm); } el.textContent = '+' + Math.floor(c); }, 25); cObs.unobserve(el); } }), { threshold: 0.5 });
        document.querySelectorAll('.counter-item [data-target]').forEach(el => cObs.observe(el));

        // ===== PARTICLES =====
        const pc = document.getElementById('particles');
        for (let i = 0; i < 25; i++) { const s = document.createElement('span'); s.style.left = Math.random()*100+'%'; s.style.top = Math.random()*100+'%'; s.style.animationDelay = Math.random()*8+'s'; s.style.animationDuration = (6+Math.random()*6)+'s'; s.style.opacity = Math.random()*0.3; const sz = (1+Math.random()*3)+'px'; s.style.width = sz; s.style.height = sz; pc.appendChild(s); }

        // ===== SMOOTH SCROLL =====
        document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', function(e) { e.preventDefault(); const t = document.querySelector(this.getAttribute('href')); if (t) t.scrollIntoView({behavior:'smooth',block:'start'}); }));

        // ===== ACTIVE NAV =====
        const secs = document.querySelectorAll('section[id]');
        window.addEventListener('scroll', () => { let cur = ''; secs.forEach(s => { if (scrollY >= s.offsetTop - 100) cur = s.id; }); document.querySelectorAll('.nav-link').forEach(l => { l.classList.remove('text-white','bg-white/10'); if (l.getAttribute('href') === '#'+cur) l.classList.add('text-white','bg-white/10'); }); });

        // ===== CHATBOT =====
        const cToggle = document.getElementById('chatToggle'), cWin = document.getElementById('chatWindow'), cOpen = document.getElementById('chatIconOpen'), cClose = document.getElementById('chatIconClose'), cPing = document.getElementById('chatPing'), cIn = document.getElementById('chatInput'), cMsg = document.getElementById('chatMessages');
        let chatOn = false;
        cToggle.addEventListener('click', () => { chatOn = !chatOn; cWin.classList.toggle('hidden', !chatOn); cOpen.classList.toggle('hidden', chatOn); cClose.classList.toggle('hidden', !chatOn); cPing.classList.toggle('hidden', chatOn); if (chatOn) setTimeout(() => cIn.focus(), 300); });

        const resp = { 'icdl':'🎓 شهادة ICDL معتمدة دولياً تشمل 7 وحدات\n• أساسيات الحاسوب • الإنترنت\n• Word, Excel, PowerPoint\n• Access, أمن المعلومات\n\n🎉 خصم 50%!\n👨‍🏫 إشراف دكاترة جامعيين\n📞 01099321173', 'ic3':'💻 شهادة IC3 في الوعي الحاسوبي\n1️⃣ أساسيات الحوسبة\n2️⃣ التطبيقات الرئيسية\n3️⃣ الاتصال عبر الإنترنت\n\n👨‍🏫 إشراف دكاترة جامعيين\n📞 01099321173', 'سجل':'📝 للتسجيل:\n1️⃣ واتساب: 01099321173\n2️⃣ فيسبوك: TecnoSoftCAI\n3️⃣ موقعنا: tecnosoft-dr-amr.netlify.app', 'تكلفة':'💰 خصم 50% على جميع الكورسات!\n📞 للسعر الدقيق: 01099321173', 'عن بعد':'💻 تعليم عن بعد:\n✅ فيديوهات مباشرة ومسجلة\n✅ تفاعل مع المدرب\n✅ اختبارات أونلاين', 'أطفال':'👶 برمجة الأطفال (8+):\n🎮 تصميم ألعاب\n🤖 روبوتات وذكاء اصطناعي\n💡 منهج STEM', 'برمج':'👨‍💻 كورسات البرمجة:\n🌐 تطوير الويب\n📱 تطبيقات الموبايل\n🤖 الذكاء الاصطناعي\n\nمن الصفر للاحتراف! ⚡', 'موقع':'🌐 تصميم مواقع:\n✅ متجاوبة • SEO • سرعة\n✅ لوحة تحكم • SSL\n📞 01099321173', 'تطبيق':'📱 تطبيقات:\n✅ Android & iOS\n✅ Flutter, Firebase\n📞 01099321173', 'دكت':'👨‍🏫 إشراف دكاترة جامعيين في:\n🎓 علوم الحاسوب\n🎓 هندسة البرمجيات\n🎓 الذكاء الاصطناعي', 'شكر':'العفو! 😊 لأي سؤال لا تتردد! 🚀' };

        function findR(m) { const l = m.toLowerCase(); for (const [k,v] of Object.entries(resp)) { if (l.includes(k)) return v; } if (l.includes('مرحب')||l.includes('اهلا')||l.includes('سلام')) return 'أهلاً! 👋 كيف أساعدك؟\n• كورسات ICDL/IC3\n• تصميم المواقع\n• البرمجة والذكاء الاصطناعي'; return '🤔 تواصل معنا:\n📞 01099321173\nأو اسألني عن الكورسات!'; }

        function sendMsg() { const m = cIn.value.trim(); if (!m) return; addM(m,'user'); cIn.value = ''; showT(); setTimeout(() => { rmT(); addM(findR(m),'bot'); }, 800+Math.random()*800); }
        function sendQuickMessage(m) { cIn.value = m; sendMsg(); }
        function addM(t, s) { const d = document.createElement('div'); d.className = 'chat-message flex gap-2.5 items-start'; if (s==='user') { d.style.direction='rtl'; d.innerHTML = `<div class="bg-gradient-to-br from-primary-500/90 to-accent-500/90 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] mr-auto shadow-lg"><p class="text-sm text-white leading-relaxed" style="white-space:pre-wrap">${t}</p></div><div class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0 mt-1"><span class="iconify text-white" data-icon="mdi:account" data-width="16"></span></div>`; } else { d.innerHTML = `<div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 mt-1"><span class="iconify text-white" data-icon="mdi:robot-happy-outline" data-width="16"></span></div><div class="bg-white/[0.06] border border-white/[0.06] rounded-2xl rounded-tr-sm px-4 py-3 max-w-[82%]"><p class="text-sm text-gray-200 leading-relaxed" style="white-space:pre-wrap">${t}</p></div>`; } cMsg.appendChild(d); cMsg.scrollTop = cMsg.scrollHeight; }
        function showT() { const d = document.createElement('div'); d.id = 'tI'; d.className = 'chat-message flex gap-2.5 items-start'; d.innerHTML = `<div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 mt-1"><span class="iconify text-white" data-icon="mdi:robot-happy-outline" data-width="16"></span></div><div class="bg-white/[0.06] border border-white/[0.06] rounded-2xl rounded-tr-sm px-4 py-3"><div class="flex items-center gap-1.5"><div class="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style="animation-delay:0ms"></div><div class="w-2 h-2 bg-accent-400 rounded-full animate-bounce" style="animation-delay:150ms"></div><div class="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style="animation-delay:300ms"></div></div></div>`; cMsg.appendChild(d); cMsg.scrollTop = cMsg.scrollHeight; }
        function rmT() { const t = document.getElementById('tI'); if (t) t.remove(); }

        // ===== TILT =====
        document.querySelectorAll('.card-hover').forEach(c => { c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); const rx = (e.clientY - r.top - r.height/2)/25; const ry = (r.width/2 - e.clientX + r.left)/25; c.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px) scale(1.02)`; }); c.addEventListener('mouseleave', () => { c.style.transform = ''; }); });
