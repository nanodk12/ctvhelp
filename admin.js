// Denne fil skal vise anmeldelser fra localStorage

function visAnmeldelser() {
    const reviewsList = document.getElementById('reviews-list');
    let reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p>Ingen anmeldelser endnu.</p>';
    } else {
        reviewsList.innerHTML = '';
        reviews.forEach((review, idx) => {
            const div = document.createElement('div');
            div.className = 'review-item';
            div.innerHTML = `<strong>${review.navn}</strong> (${review.email})<br><em>${review.type}</em><br>${review.besked}<br><button class='fjern-anmeldelse' data-idx='${idx}'>Fjern</button><hr>`;
            reviewsList.appendChild(div);
        });
        // Tilføj event listeners til fjern-knapper
        const fjernKnapper = reviewsList.querySelectorAll('.fjern-anmeldelse');
        fjernKnapper.forEach(knap => {
            knap.onclick = function() {
                const index = parseInt(this.getAttribute('data-idx'));
                reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
                reviews.splice(index, 1);
                localStorage.setItem('reviews', JSON.stringify(reviews));
                visAnmeldelser();
            };
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    visAnmeldelser();
    // Opdater anmeldelser automatisk hvert 2. sekund
    setInterval(visAnmeldelser, 2000);
});