// Smooth scroll to sections
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({behavior: 'smooth'});
}

// AI Assistant
async function askAI() {
    const prompt = document.getElementById('prompt').value;
    const res = await fetch('http://127.0.0.1:5000/ask', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({prompt})
    });
    const data = await res.json();
    document.getElementById('response').innerText = data.response;
}

// Contact Form
const form = document.getElementById('contactForm');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    document.getElementById('formStatus').innerText = "Message sent successfully!";
    form.reset();
});
