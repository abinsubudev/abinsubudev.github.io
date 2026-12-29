// Header: stays at the top, and turns white once scrolled.
(() => {
    const header = document.querySelector('.site-header');
    const heroName = document.querySelector('.hero-name');
    const toggle = document.querySelector('.menu-toggle');
    const links = [...document.querySelectorAll('.header-nav a')];
    const sections = links.map((link) => document.querySelector(link.hash));

    const setMenu = (open) => {
        document.body.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    const update = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 40);
        // The header name only appears once the large one in the hero has scrolled away.
        header.classList.toggle('is-name-hidden', heroName.getBoundingClientRect().bottom > 70);

        // Underline the section being read.
        const line = window.innerHeight * 0.4;
        const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 2;
        const passed = sections.filter((section) => section.getBoundingClientRect().top <= line).length;
        const current = atEnd ? links.length - 1 : passed - 1;
        links.forEach((link, i) => {
            if (i === current) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    };

    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    links.forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', () => setMenu(false));
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();

// Tech stacks: the plain list becomes buttons with one explanation at a time.
// Without JavaScript every explanation stays visible.
document.querySelectorAll('.project-stack').forEach((stack) => {
    const list = stack.querySelector('dl');
    const terms = [...list.querySelectorAll('dt')];
    const picker = document.createElement('div');
    const note = document.createElement('p');
    picker.className = 'tech-list';
    note.className = 'tech-note';
    note.setAttribute('aria-live', 'polite');

    const buttons = terms.map((term) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = term.textContent;
        button.addEventListener('click', () => pick(button, term));
        picker.append(button);
        return button;
    });

    function pick(button, term) {
        note.textContent = term.nextElementSibling.textContent;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    }

    pick(buttons[0], terms[0]);
    list.hidden = true;
    stack.append(picker, note);
});

// Copy email address. The button only appears where the clipboard is available.
(() => {
    const button = document.querySelector('.copy-btn');
    const status = document.querySelector('.copy-status');
    if (!navigator.clipboard) return;

    button.hidden = false;
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText('abinsubu34@gmail.com');
            status.textContent = 'Email address copied';
        } catch {
            status.textContent = 'Copying was blocked. Select the address above instead.';
        }
    });
})();

// Animations. If GSAP does not load, or the visitor prefers reduced motion, the page simply shows as it is.
(() => {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
        heroIntro();
        listRows();
        return projectScenes();
    });

    // Wide screens only: on phones the name and portrait are stacked and would slide apart.
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 992px)', () => {
        const scrollTrigger = { trigger: '.hero-wrap', start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hero-name span:first-child', { xPercent: -14, ease: 'none', scrollTrigger });
        gsap.to('.hero-name span:last-child', { xPercent: 14, ease: 'none', scrollTrigger });
        gsap.to('.portrait-holder', { yPercent: 10, ease: 'none', scrollTrigger });
    });

    // The two halves of the name part to make room as the portrait rises.
    function heroIntro() {
        gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.1 } })
            .from('.hero-name span:first-child', { x: 160, autoAlpha: 0 }, 0.1)
            .from('.hero-name span:last-child', { x: -160, autoAlpha: 0 }, 0.1)
            .from('.header-logo, .header-nav li, .header-side', { y: -26, autoAlpha: 0, stagger: 0.07, duration: 0.7, clearProps: 'all' }, 0.4)
            .from('.portrait-holder', { y: 140, autoAlpha: 0, duration: 1.3 }, 0.25)
            .from('.hero-bottom .hero-item', { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.8 }, 0.8);
    }

    // Each scene: the name closes in and the devices rise into place as it arrives,
    // then it holds still while the website scrolls inside the screens.
    function projectScenes() {
        document.documentElement.classList.add('has-motion');

        const sideBySide = window.matchMedia('(min-width: 992px)').matches;

        gsap.utils.toArray('.project-scroll').forEach((scene) => {
            const words = scene.querySelectorAll('.project-name span');
            const arrive = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: { trigger: scene, start: 'top 85%', end: 'top top', scrub: 0.6 },
            });
            arrive.from(words[0], { xPercent: -35 }, 0).from(words[1], { xPercent: sideBySide ? -60 : 35 }, 0);

            const laptop = scene.querySelector('.laptop');
            const phone = scene.querySelector('.phone');
            if (laptop) arrive.from(laptop, { y: 200, scale: 0.88 }, 0);
            if (phone) arrive.from(phone, { y: 420, rotation: 22 }, 0);

            const hold = { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true };
            scene.querySelectorAll('.laptop-screen, .phone-screen').forEach((screen) => {
                const page = screen.querySelector('img');
                gsap.to(page, { y: () => screen.clientHeight - page.offsetHeight, ease: 'none', scrollTrigger: hold });
            });
        });

        return () => document.documentElement.classList.remove('has-motion');
    }

    // Experience and skills rows fade up one by one.
    function listRows() {
        gsap.utils.toArray('.experience-item, .skills-item').forEach((row) => {
            gsap.from(row, {
                y: 30,
                autoAlpha: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: row, start: 'top 88%' },
            });
        });
    }

    // Portrait: the two-tone version spreads out from the mouse, and closes back to it on the way out.
    if (window.matchMedia('(hover: hover)').matches) {
        const holder = document.querySelector('.portrait-holder');
        const twoTone = holder.querySelector('.portrait-two-tone');
        const still = window.matchMedia('(prefers-reduced-motion: reduce)');
        const reveal = (e, size) => {
            const box = holder.getBoundingClientRect();
            const x = ((e.clientX - box.left) / box.width) * 100;
            const y = ((e.clientY - box.top) / box.height) * 100;
            const circle = (radius) => `circle(${radius}% at ${x}% ${y}%)`;
            gsap.fromTo(twoTone, { clipPath: circle(size ? 0 : 150) }, {
                clipPath: circle(size),
                duration: still.matches ? 0 : 0.8,
                ease: 'power2.inOut',
                overwrite: true,
            });
        };
        holder.addEventListener('pointerenter', (e) => reveal(e, 150));
        holder.addEventListener('pointerleave', (e) => reveal(e, 0));
    }

    // Web fonts change heights, so measure again once they are in.
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
