// ===== Bouton "Utiliser ma position" =====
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

// ===== Envoi vers WhatsApp =====
const form = document.getElementById('form-commande');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const data = new FormData(form);
        let msg = "Nouvelle demande Zwizo Car\n";

        for (const [nom, valeur] of data.entries()) {
            if (!String(valeur).trim()) continue;
            msg += nom + " : " + valeur + "\n";
        }

        const url = 'https://wa.me/212779084860?text=' + encodeURIComponent(msg);
        const merci = document.getElementById('merci');

        if (merci) {
            document.getElementById('merci-lien').href = url;
            merci.hidden = false;
            setTimeout(function () { location.href = url; }, 1500);
        } else {
            location.href = url;
        }
    });

    // Si l'utilisateur revient de WhatsApp, on cache le message
    window.addEventListener('pageshow', function () {
        const merci = document.getElementById('merci');
        if (merci) merci.hidden = true;
    });
}

// ===== Vidéos dans les cartes de voitures =====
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
    } else {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { start(); } else { stop(); }
            });
        }, { threshold: 0.6 });
        observer.observe(media);
    }
});

// ===== Page réservation : résumé, total, dates, voiture choisie =====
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
    const champDuree = document.getElementById('champ-duree');
    const champTotal = document.getElementById('champ-total');

    // Voiture choisie depuis la page d'accueil : reservation.html?voiture=Clio%205
    const choisie = new URLSearchParams(location.search).get('voiture');
    if (choisie) {
        for (const opt of voiture.options) {
            if (opt.value === choisie) { voiture.value = choisie; break; }
        }
    }

    // Dates : pas de date dans le passé, retour après le départ
    const today = new Date().toISOString().split('T')[0];
    depart.min = today;
    retour.min = today;

    function maj() {
        const opt = voiture.options[voiture.selectedIndex];
        const prix = Number(opt.dataset.prix);

        sumImg.src = opt.dataset.img;
        sumImg.alt = opt.value;
        sumNom.textContent = opt.value;
        sumPrix.textContent = prix + ' DH / jour';

        if (depart.value && retour.value && retour.value >= depart.value) {
            const jours = Math.max(1, Math.round((new Date(retour.value) - new Date(depart.value)) / 86400000));
            const total = jours * prix;
            sumDuree.textContent = jours + (jours > 1 ? ' jours' : ' jour');
            sumTotal.textContent = total + ' DH';
            champDuree.value = jours + (jours > 1 ? ' jours' : ' jour');
            champTotal.value = jours + ' × ' + prix + ' DH = ' + total + ' DH';
        } else {
            sumDuree.textContent = '—';
            sumTotal.textContent = '—';
            champDuree.value = '';
            champTotal.value = '';
        }
    }

    depart.addEventListener('change', function () {
        retour.min = depart.value || today;
        if (retour.value && retour.value < depart.value) retour.value = '';
        maj();
    });
    retour.addEventListener('change', maj);
    voiture.addEventListener('change', maj);
    maj();
})();