/* LOGIN PAGE SCRIPT */

/* ---------- SETTINGS ---------- */
// Ilagay dito ang Client ID galing sa Google Cloud Console
const GOOGLE_CLIENT_ID = 'PASTE_YOUR_CLIENT_ID_HERE.apps.googleusercontent.com';

/* ---------- Icons (para hindi paulit-ulit sa HTML) ---------- */
const EYE_CLOSED = '<svg class="eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10c2.5 3 5.5 4.5 9 4.5s6.5-1.5 9-4.5"/><path d="M5.5 12.5 4 15"/><path d="M9.5 14.2 9 17"/><path d="M14.5 14.2 15 17"/><path d="M18.5 12.5 20 15"/></svg>';
const EYE_OPEN = '<svg class="eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const GOOGLE = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

document.querySelectorAll('.google-login').forEach((b) => b.insertAdjacentHTML('afterbegin', GOOGLE));

/* ---------- Show/hide password (mata na icon) ---------- */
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

const SLIDE = 60;        // gaano kalayo dumudulas (px)
const DURATION = 400;    // gaano katagal (ms)

function swapTo(name, animate = true) {
    if (name === current || busy || !views[name]) return;
    const from = views[current];
    const to = views[name];
    const dir = name === 'signup' ? 1 : -1;   // signup: galing kanan, signin: galing kaliwa
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!animate || reduceMotion) {
        from.classList.remove('active');
        to.classList.add('active');
        afterSwap(name, to);
        return;
    }

    busy = true;
    const startHeight = wrap.offsetHeight;

    // Ipatong ang lumang form habang lumalabas, ipakita ang bago
    Object.assign(from.style, { position: 'absolute', top: '0', left: '0', right: '0' });
    to.classList.add('active');
    const endHeight = to.offsetHeight;

    // 1. Taas ng panel: dahan-dahang humahaba o umiikli
    wrap.animate(
        [{ height: startHeight + 'px' }, { height: endHeight + 'px' }],
        { duration: DURATION + 50, easing: 'ease' }
    );

    // 2. Papasok na form: fade in + dulas mula sa gilid
    to.animate(
        [
            { opacity: 0, transform: `translateX(${SLIDE * dir}px)` },
            { opacity: 1, transform: 'translateX(0)' }
        ],
        { duration: DURATION, easing: 'ease' }
    );

    // 3. Lalabas na form: fade out + dulas papunta sa kabilang gilid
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

// Kung login.html#signup ang binuksan, diretso sa Create Account
if (location.hash === '#signup') swapTo('signup', false);

/* ---------- Forms ---------- */
document.getElementById('signin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // TODO: i-connect sa backend
});

document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const match = document.getElementById('signup-password').value === document.getElementById('signup-confirm').value;
    document.getElementById('pw-error').hidden = match;
    if (!match) return;

    // TODO: i-send sa backend ang account details, at ang backend ang magpapadala ng code sa email
    openVerify(document.getElementById('signup-email').value);
});


/* ---------- VERIFICATION MODAL ---------- */
const verifyModal = document.getElementById('verify-modal');
const verifyBox = verifyModal.querySelector('.verify-box');
const codeInputs = [...verifyModal.querySelectorAll('.verify-code input')];
const verifyError = document.getElementById('verify-error');
const resendBtn = document.getElementById('verify-resend');
const verifySubmit = document.getElementById('verify-submit');
let resendTimer = null;

function openVerify(email) {
    document.getElementById('verify-email').textContent = email;
    codeInputs.forEach((i) => { i.value = ''; i.classList.remove('filled'); });
    verifyError.hidden = true;
    verifySubmit.textContent = 'Verify';
    verifySubmit.disabled = false;
    verifyModal.hidden = false;

    // Animation: fade in ang background, umaangat ang box
    verifyModal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease' });
    verifyBox.animate(
        [{ opacity: 0, transform: 'translateY(20px) scale(0.96)' }, { opacity: 1, transform: 'none' }],
        { duration: 300, easing: 'ease-out' }
    );

    codeInputs[0].focus();
    startResendCountdown();
}

function closeVerify() {
    const fade = verifyModal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease' });
    fade.onfinish = () => { verifyModal.hidden = true; };
    clearInterval(resendTimer);
}

// Pag-type ng code: isang number kada box, auto-lipat sa susunod
codeInputs.forEach((input, idx) => {
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '').slice(-1);
        input.classList.toggle('filled', input.value !== '');
        verifyError.hidden = true;
        if (input.value && idx < codeInputs.length - 1) codeInputs[idx + 1].focus();
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && idx > 0) codeInputs[idx - 1].focus();
        if (e.key === 'ArrowLeft' && idx > 0) codeInputs[idx - 1].focus();
        if (e.key === 'ArrowRight' && idx < codeInputs.length - 1) codeInputs[idx + 1].focus();
        if (e.key === 'Enter') verifySubmit.click();
    });

    // Kapag pinaste ang buong code
    input.addEventListener('paste', (e) => {
        e.preventDefault();
        const digits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, codeInputs.length);
        digits.split('').forEach((d, i) => {
            codeInputs[i].value = d;
            codeInputs[i].classList.add('filled');
        });
        codeInputs[Math.min(digits.length, codeInputs.length - 1)].focus();
    });
});

// Resend na may countdown (para hindi ma-spam)
function startResendCountdown() {
    let seconds = 30;
    resendBtn.disabled = true;
    resendBtn.textContent = `Resend in ${seconds}s`;
    clearInterval(resendTimer);
    resendTimer = setInterval(() => {
        seconds--;
        if (seconds <= 0) {
            clearInterval(resendTimer);
            resendBtn.disabled = false;
            resendBtn.textContent = 'Click to resend.';
        } else {
            resendBtn.textContent = `Resend in ${seconds}s`;
        }
    }, 1000);
}

resendBtn.addEventListener('click', () => {
    // TODO: tawagin ang backend para magpadala ulit ng code
    startResendCountdown();
});

verifySubmit.addEventListener('click', () => {
    const code = codeInputs.map((i) => i.value).join('');
    if (code.length < codeInputs.length) {
        verifyError.textContent = 'Please enter the 4-digit code.';
        verifyError.hidden = false;
        verifyBox.animate(
            [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }],
            { duration: 300 }
        );
        return;
    }

    // TODO: i-check sa backend kung tama ang code
    verifySubmit.textContent = 'Verified ✓';
    verifySubmit.disabled = true;
    setTimeout(() => {
        closeVerify();
        document.getElementById('signup-form').reset();
        swapTo('signin');
    }, 1000);
});

document.getElementById('verify-cancel').addEventListener('click', closeVerify);

// Isara kapag pinindot ang Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !verifyModal.hidden) closeVerify();
});


/* ---------- CONTINUE WITH GOOGLE ---------- */
const googleBtn = document.querySelector('.google-login');
const googleError = document.getElementById('google-error');
let googleClient = null;

function showGoogleError(msg) {
    googleError.textContent = msg;
    googleError.hidden = false;
}

function initGoogle() {
    if (!window.google || !google.accounts || !google.accounts.oauth2) return false;
    googleClient = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'openid email profile',
        callback: handleGoogleLogin
    });
    return true;
}

googleBtn.addEventListener('click', () => {
    googleError.hidden = true;
    if (!googleClient && !initGoogle()) {
        showGoogleError('Google Sign-In is still loading. Please try again.');
        return;
    }
    googleClient.requestAccessToken();   // bubukas ang Google popup
});

async function handleGoogleLogin(response) {
    if (response.error) {
        showGoogleError('Google sign-in was cancelled. Please try again.');
        return;
    }

    try {
        // Kunin ang pangalan, email at picture ng user
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${response.access_token}` }
        });
        const user = await res.json();

        // I-save para magamit sa ibang page (hal. ipakita ang pangalan sa navbar)
        localStorage.setItem('teyventureUser', JSON.stringify({
            name: user.name,
            email: user.email,
            picture: user.picture
        }));

        // TODO: kung may backend na, i-send dito ang token para ma-verify at ma-save ang user

        window.location.href = 'home.html';
    } catch (err) {
        showGoogleError('Something went wrong. Please try again.');
    }
}

/* ---------- LINISIN ANG FORMS PAG-REFRESH ---------- */
// Kusang ibinabalik ng browser ang mga na-type bago mag-refresh,
// kaya nire-reset natin ang lahat tuwing bubukas o babalik sa page.
window.addEventListener('pageshow', () => {
    document.querySelectorAll('form').forEach((form) => form.reset());

    // Ibalik sa nakatagong password at nakapikit na mata
    document.querySelectorAll('.toggle-password').forEach((btn) => {
        btn.previousElementSibling.type = 'password';
        btn.classList.remove('is-visible');
        btn.setAttribute('aria-label', 'Show password');
    });

    document.getElementById('pw-error').hidden = true;
    googleError.hidden = true;
});