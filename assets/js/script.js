/* =========================================================================
   LidTech Design — comportements
   Regle : sans JavaScript, la page reste entierement lisible et navigable.
   Le JS n'ajoute que du confort, jamais du contenu indispensable.
   ========================================================================= */
(function () {
    'use strict';

    /* --- Revelation au defilement -------------------------------------- */
    var reveals = document.querySelectorAll('.reveal, .zone');

    if (!('IntersectionObserver' in window)) {
        // Repli : tout est visible immediatement.
        Array.prototype.forEach.call(reveals, function (el) {
            el.classList.add('is-in');
        });
    } else {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                observer.unobserve(entry.target); // une seule fois
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });

        Array.prototype.forEach.call(reveals, function (el) {
            observer.observe(el);
        });
    }

    /* --- Adresse de contact assemblee au runtime ------------------------
       L'adresse n'apparait jamais en clair dans le HTML servi : cela evite
       la collecte automatisee. Sans JS, un repli <noscript> prend le relais. */
    var MAIL_USER = 'walidbenjib59';
    var MAIL_DOMAIN = 'gmail.com';
    var address = MAIL_USER + '@' + MAIL_DOMAIN;

    Array.prototype.forEach.call(document.querySelectorAll('[data-mail]'), function (el) {
        var subject = el.getAttribute('data-mail-subject');
        var href = 'mailto:' + address;
        if (subject) href += '?subject=' + encodeURIComponent(subject);
        el.setAttribute('href', href);
        if (el.hasAttribute('data-mail-text')) el.textContent = address;
        el.removeAttribute('data-mail');
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-mail-plain]'), function (el) {
        el.textContent = address;
    });

    /* --- Menu de navigation mobile -------------------------------------- */
    var burger = document.querySelector('.burger');
    var nav = document.getElementById('nav-principal');
    if (!burger || !nav) return;

    var MOBILE = window.matchMedia('(max-width: 52rem)');
    var lastFocus = null;

    function focusables() {
        return nav.querySelectorAll('a[href], button:not([disabled])');
    }

    function open() {
        burger.setAttribute('aria-expanded', 'true');
        nav.hidden = false;
        document.body.style.overflow = 'hidden';
        lastFocus = document.activeElement;
        var f = focusables();
        if (f.length) f[0].focus();
    }

    function close(restoreFocus) {
        burger.setAttribute('aria-expanded', 'false');
        if (MOBILE.matches) nav.hidden = true;
        document.body.style.overflow = '';
        if (restoreFocus && lastFocus) lastFocus.focus();
    }

    function sync() {
        if (MOBILE.matches) {
            nav.hidden = burger.getAttribute('aria-expanded') !== 'true';
            document.body.style.overflow =
                burger.getAttribute('aria-expanded') === 'true' ? 'hidden' : '';
        } else {
            // Au-dela du seuil mobile, la navigation est toujours visible.
            nav.hidden = false;
            document.body.style.overflow = '';
        }
    }

    burger.addEventListener('click', function () {
        if (burger.getAttribute('aria-expanded') === 'true') close(true);
        else open();
    });

    // Fermeture au choix d'une destination.
    nav.addEventListener('click', function (e) {
        if (e.target.closest('a') && MOBILE.matches) close(false);
    });

    document.addEventListener('keydown', function (e) {
        if (!MOBILE.matches || burger.getAttribute('aria-expanded') !== 'true') return;

        if (e.key === 'Escape') {
            close(true);
            return;
        }

        if (e.key !== 'Tab') return;

        // Piege de focus : le clavier ne sort pas du panneau ouvert.
        var f = focusables();
        if (!f.length) return;
        var first = f[0];
        var last = f[f.length - 1];
        var active = document.activeElement;

        if (e.shiftKey && (active === first || active === burger)) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && active === last) {
            e.preventDefault();
            burger.focus();
        }
    });

    if (MOBILE.addEventListener) MOBILE.addEventListener('change', sync);
    else if (MOBILE.addListener) MOBILE.addListener(sync);

    sync();
})();
