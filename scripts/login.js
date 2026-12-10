/* LOGIN PAGE SCRIPT */

/* ---------- Icons---------- */
const EYE_CLOSED = '<svg class="eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10c2.5 3 5.5 4.5 9 4.5s6.5-1.5 9-4.5"/><path d="M5.5 12.5 4 15"/><path d="M9.5 14.2 9 17"/><path d="M14.5 14.2 15 17"/><path d="M18.5 12.5 20 15"/></svg>';
const EYE_OPEN = '<svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const GOOGLE = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

document.querySelectorAll('.google-login').forEach((b) => b.insertAdjacentHTML('afterbegin', GOOGLE));

/* ---------- Show/hide password ---------- */
document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.innerHTML = EYE_CLOSED + EYE_OPEN;
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.classList.toggle('is-visible', show);
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
});

/* ---------- Swap animation: Sign In <-> Create Account ---------- */
const wrap = document.querySelector('.auth-views');
const views = {
    signin: document.getElementById('view-signin'),
    signup: document.getElementById('view-signup')
};
const titles = {
    signin: 'Sign In | TeyVenture Travel',
    signup: 'Create Account | TeyVenture Travel'
};
let current = 'signin';
let busy = false;

const SLIDE = 60;        // how far the view slides in/out (px)
const DURATION = 400;    // how long the animation takes (ms)

function swapTo(name, animate = true) {
    if (name === current || busy || !views[name]) return;
    const from = views[current];
    const to = views[name];
    const dir = name === 'signup' ? 1 : -1;  
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!animate || reduceMotion) {
        from.classList.remove('active');
        to.classList.add('active');
        afterSwap(name, to);
        return;
    }

    busy = true;
    const startHeight = wrap.offsetHeight;

    // set to position absolute for animation, so it doesn't affect the height of the wrapper
    Object.assign(from.style, { position: 'absolute', top: '0', left: '0', right: '0' });
    to.classList.add('active');
    const endHeight = to.offsetHeight;

    // animate height ng wrapper
    wrap.animate(
        [{ height: startHeight + 'px' }, { height: endHeight + 'px' }],
        { duration: DURATION + 50, easing: 'ease' }
    );

    // fade in
    to.animate(
        [
            { opacity: 0, transform: `translateX(${SLIDE * dir}px)` },
            { opacity: 1, transform: 'translateX(0)' }
        ],
        { duration: DURATION, easing: 'ease' }
    );

    // fade out
    const leaving = from.animate(
        [
            { opacity: 1, transform: 'translateX(0)' },
            { opacity: 0, transform: `translateX(${-SLIDE * dir}px)` }
        ],
        { duration: DURATION, easing: 'ease', fill: 'forwards' }
    );

    leaving.onfinish = () => {
        from.classList.remove('active');
        from.removeAttribute('style');
        leaving.cancel();
        busy = false;
    };

    afterSwap(name, to);
}

function afterSwap(name, to) {
    current = name;
    document.title = titles[name];
    history.replaceState(null, '', '#' + name);
    to.querySelector('input').focus({ preventScroll: true });
}

document.querySelectorAll('[data-switch]').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        swapTo(link.dataset.switch);
    });
});

// execute swapTo() on page load if URL hash is #signup
if (location.hash === '#signup') swapTo('signup', false);

/* ---------- Forms ---------- */
document.getElementById('signin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
});

document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const match = document.getElementById('signup-password').value === document.getElementById('signup-confirm').value;
    document.getElementById('pw-error').hidden = match;
    
});