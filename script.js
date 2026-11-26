//localisation
const btnPosition = document.getElementById('btn-position');
if (btnPosition) {
    btnPosition.addEventListener('click', function () {
        const champ = document.getElementById('localisation');
        const msg = document.getElementById('position-msg');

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
            function () {
                msg.textContent = "Impossible d'obtenir la position. Écrivez l'adresse.";
            }
        );
    });
}
//wattsap
const form = document.getElementById('form-commande');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const data = new FormData(form);
        let msg = "Nouvelle demande Zwizo Car\n";

        for (const [nom, valeur] of data.entries()) {
            msg += nom + " : " + valeur + "\n";
        }

        location.href = 'https://wa.me/212779084860?text=' + encodeURIComponent(msg);
    });
}
// Video f l'cartat dyal l'voitures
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
        // Ordinateur : souris
        media.addEventListener('mouseenter', start);
        media.addEventListener('mouseleave', stop);
    } else {
        // Telephone : l'video kaybda mnin tt-tl3 l'voiture f l'écran
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) { start(); } else { stop(); }
            });
        }, { threshold: 0.6 });

        observer.observe(media);
    }
});