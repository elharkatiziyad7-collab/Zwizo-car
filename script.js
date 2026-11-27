
const btnPosition = document.getElementById('btn-position');

if (btnPosition) {
    btnPosition.addEventListener('click', function () {
        const champ = document.getElementById('localisation');
        const msg = document.getElementById('position-msg');

        if (!window.isSecureContext) {
            msg.textContent = "La localisation exige HTTPS. Écrivez l'adresse à la main.";
            return;
        }

        if (!navigator.geolocation) {
            msg.textContent = "Votre navigateur ne supporte pas la géolocalisation.";
            return;
        }

        msg.textContent = "Recherche de votre position...";

        navigator.geolocation.getCurrentPosition(
            function (pos) {
                const lat = pos.coords.latitude.toFixed(6);
                const lng = pos.coords.longitude.toFixed(6);
                champ.value = 'https://www.google.com/maps?q=' + lat + ',' + lng;
                msg.textContent = "Position détectée ✔";
            },
            function (err) {
                if (err.code === 1) msg.textContent = "Autorisation refusée. Écrivez l'adresse à la main.";
                else if (err.code === 2) msg.textContent = "Position indisponible. Activez le GPS.";
                else msg.textContent = "Délai dépassé. Réessayez.";
            }
        );
    });
}

const form = document.getElementById('form-commande');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const depart = document.getElementById('depart');
const retour = document.getElementById('retour');

if (!depart.value || !retour.value || retour.value <= depart.value) {
    alert("La date de retour doit être après la date de départ.");
    retour.focus();
    return;
}

        const data = new FormData(form);
        let msg = "Nouvelle demande Zwizo Car\n";

        for (const [nom, valeur] of data.entries()) {
            if (!String(valeur).trim()) continue;
            msg += nom + " : " + valeur + "\n";
        }

        const url = 'https://wa.me/212779084860?text=' + encodeURIComponent(msg);
        const merci = document.getElementById('merci');
        const merciLien = document.getElementById('merci-lien');

        if (merci && merciLien) {
            merciLien.href = url;
            merci.hidden = false;
        } else {
            window.location.href = url;
        }
    });

    window.addEventListener('pageshow', function () {
        const merci = document.getElementById('merci');
        if (merci) merci.hidden = true;
    });
}

document.querySelectorAll('.media').forEach(function (media) {
    const video = media.querySelector('video');
    if (!video) return;

    function start() {
        media.classList.add('playing');
        video.play().catch(function () {});
    }

    function stop() {
        media.classList.remove('playing');
        video.pause();
        video.currentTime = 0;
    }

    if (window.matchMedia('(hover: hover)').matches) {
        media.addEventListener('mouseenter', start);
        media.addEventListener('mouseleave', stop);
    } else if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    start();
                } else {
                    stop();
                }
            });
        }, { threshold: 0.6 });

        observer.observe(media);
    }
});

(function () {
    const voiture = document.getElementById('voiture');
    if (!voiture) return;

    const depart = document.getElementById('depart');
    const retour = document.getElementById('retour');
    const sumImg = document.getElementById('sum-img');
    const sumNom = document.getElementById('sum-nom');
    const sumPrix = document.getElementById('sum-prix');
    const sumDuree = document.getElementById('sum-duree');
    const sumTotal = document.getElementById('sum-total');
    const mobileImg = document.getElementById('mobile-sum-img');
    const mobileNom = document.getElementById('mobile-sum-nom');
    const mobilePrix = document.getElementById('mobile-sum-prix');
    const mobileDuree = document.getElementById('mobile-sum-duree');
    const mobileTotal = document.getElementById('mobile-sum-total');
    const champDuree = document.getElementById('champ-duree');
    const champTotal = document.getElementById('champ-total');

    const choisie = new URLSearchParams(location.search).get('voiture');

    if (choisie) {
        for (const opt of voiture.options) {
            if (opt.value === choisie) {
                voiture.value = choisie;
                break;
            }
        }
    }

    const maintenant = new Date();
    const today = [
        maintenant.getFullYear(),
        String(maintenant.getMonth() + 1).padStart(2, '0'),
        String(maintenant.getDate()).padStart(2, '0')
    ].join('-');

    depart.min = today;
    retour.min = today;

    function maj() {
        const opt = voiture.options[voiture.selectedIndex];
        const prix = Number(opt.dataset.prix);

        sumImg.src = opt.dataset.img;
        sumImg.alt = opt.value;
        sumNom.textContent = opt.value;
        sumPrix.textContent = prix + ' DH / jour';

        if (mobileImg) {
            mobileImg.src = opt.dataset.img;
            mobileImg.alt = opt.value;
            mobileNom.textContent = opt.value;
            mobilePrix.textContent = prix + ' DH / jour';
        }

        if (depart.value && retour.value && retour.value > depart.value) {
            const debut = new Date(depart.value + 'T00:00:00');
            const fin = new Date(retour.value + 'T00:00:00');
            const jours = Math.round((fin - debut) / 86400000);
            const total = jours * prix;

            sumDuree.textContent = jours + (jours > 1 ? ' jours' : ' jour');
            sumTotal.textContent = total + ' DH';

            champDuree.value = jours + (jours > 1 ? ' jours' : ' jour');
            champTotal.value = jours + ' × ' + prix + ' DH = ' + total + ' DH';

            if (mobileDuree) mobileDuree.textContent = sumDuree.textContent;
            if (mobileTotal) mobileTotal.textContent = sumTotal.textContent;
        } else {
            sumDuree.textContent = '—';
            sumTotal.textContent = '—';
            champDuree.value = '';
            champTotal.value = '';

            if (mobileDuree) mobileDuree.textContent = '—';
            if (mobileTotal) mobileTotal.textContent = '—';
        }
    }

    depart.addEventListener('change', function () {
        retour.min = depart.value || today;

        if (retour.value && retour.value <= depart.value) {
            retour.value = '';
        }

        maj();
    });

    retour.addEventListener('change', maj);
    voiture.addEventListener('change', maj);

    maj();
})();

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('open');

        const isOpen = navMenu.classList.contains('open');
        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('open');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

document.querySelectorAll('.faq-question').forEach(function (button) {
    button.addEventListener('click', function () {
        const item = button.closest('.faq-item');
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(function (faq) {
            faq.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    });
});
