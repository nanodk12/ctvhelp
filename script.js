// Ved indsendelse af formular gemmes anmeldelsen i localStorage og brugeren sendes til modtager.html
const forms = document.querySelectorAll('.contact-form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
    const navn = form.querySelector('input[name="navn"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const besked = form.querySelector('textarea[name="besked"]').value;
        let type = 'Andet';
        if (form.closest('#computer')) type = 'Computer';
        else if (form.closest('#telefon')) type = 'Telefon';
        else if (form.closest('#vr')) type = 'VR Headset';
        const anmeldelse = { navn, email, besked, type, tidspunkt: new Date().toLocaleString() };
        const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
        reviews.push(anmeldelse);
        localStorage.setItem('reviews', JSON.stringify(reviews));
        window.location.href = 'modtager.html';
    });
});