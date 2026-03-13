document.addEventListener('DOMContentLoaded', () => {

    // --- Splash Screen Logic ---
    const enterBtn = document.getElementById('enter-btn');
    const splashScreen = document.getElementById('splash-screen');
    const appContainer = document.getElementById('app-container');

    enterBtn.addEventListener('click', () => {
        splashScreen.classList.add('hidden');
        setTimeout(() => {
            appContainer.classList.add('visible');
        }, 300); // Wait a bit for smooth transition
    });

    // --- Bottom Navigation Logic (Tab Switching) ---
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Allow smooth scrolling if needed, but here we act like tabs
            const targetId = item.getAttribute('data-target');

            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            // Add active class to clicked nav and target section
            item.classList.add('active');
            document.getElementById(targetId).classList.add('active');

            // Reset animations by re-triggering reflow
            const activeSection = document.getElementById(targetId);
            const animatedElements = activeSection.querySelectorAll('.fade-in-up');
            animatedElements.forEach(el => {
                el.style.animation = 'none';
                el.offsetHeight; /* trigger reflow */
                el.style.animation = null;
            });

            // Scroll to top when changing tabs
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // --- Countdown Logic ---
    // Wedding Date: 30 May 2026
    const weddingDate = new Date('May 30, 2026 11:00:00').getTime();

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('days').innerText = "00";
            document.getElementById('hours').innerText = "00";
            document.getElementById('minutes').innerText = "00";
            document.getElementById('seconds').innerText = "00";
            document.querySelector('.countdown-title').innerText = "Majlis Sedang Berlangsung!";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Format to always show double digits
        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    }, 1000);

    // --- RSVP Form Logic ---
    const attendanceSelect = document.getElementById('attendance');
    const paxGroup = document.getElementById('pax-group');

    attendanceSelect.addEventListener('change', (e) => {
        if (e.target.value === 'Hadir') {
            paxGroup.style.display = 'block';
        } else {
            paxGroup.style.display = 'none';
        }
    });

    const form = document.getElementById('rsvp-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const attendance = document.getElementById('attendance').value;
        const pax = document.getElementById('pax').value;
        const wishes = document.getElementById('wishes').value;

        const btn = document.querySelector('.submit-btn');
        const originalText = btn.innerText;
        btn.innerText = "Membuka WhatsApp...";
        btn.disabled = true;

        // Create WhatsApp Message
        let message = `Assalamualaikum, saya *${name}* ingin mengesahkan RSVP untuk majlis walimatul urus Atikah & Izharuddin.\n\n*Kehadiran:* ${attendance}`;

        if (attendance === 'Hadir') {
            message += `\n*Jumlah Kehadiran:* ${pax} Orang`;
        }

        if (wishes.trim() !== '') {
            message += `\n*Ucapan:* ${wishes}`;
        }

        // Phone number of Wakils (Haikal)
        const phone = "60166042644";
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp and reset form
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            form.reset();
            paxGroup.style.display = 'block'; // reset to default
            btn.innerText = originalText;
            btn.disabled = false;
        }, 800);
    });

});
