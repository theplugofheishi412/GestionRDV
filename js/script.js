// Configuration
const config = {
    joursReservationAvance: 30 // Nombre de jours maximum
};

// Initialisation des dates
function initialiserDateMin() {
    const dateInput = document.getElementById('date');
    const aujourdhui = new Date();
    const dateMin = aujourdhui.toISOString().split('T')[0];
    dateInput.min = dateMin;

    const dateMax = new Date();
    dateMax.setDate(aujourdhui.getDate() + config.joursReservationAvance);
    dateInput.max = dateMax.toISOString().split('T')[0];

    //  la date d'aujourd'hui comme valeur par defaut
    dateInput.value = dateMin;
    genererCreneauxHoraires();
}

//  les creneaux horaires
function genererCreneauxHoraires() {
    // Cette fonction peut etre etendue pour generer dynamiquement les creneaux
    // en fonction de la date selectionnee et des disponibilites
    console.log("Creneaux horaires generes pour la date selectionnee");
}

//  creneaux horaires
document.querySelectorAll('.time-slot').forEach(slot => {
    slot.addEventListener('click', function () {
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// Simulation de soumission du formulaire
document.getElementById('booking-form').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Votre rendez-vous a ete pris avec succes! Vous recevrez un email de confirmation.');
    this.reset();
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    initialiserDateMin(); // Reinitialiser la date
});

// Menu mobile 
document.querySelector('.mobile-menu').addEventListener('click', function () {
    alert('Menu mobile - À implémenter avec JavaScript avancé');
});

// Initialiser les dates au chargement de la page
document.addEventListener('DOMContentLoaded', function () {
    initialiserDateMin();

    // ecouter les changements de date
    document.getElementById('date').addEventListener('change', function () {
        genererCreneauxHoraires();
    });
});