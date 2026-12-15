const form = document.getElementById('bookingForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;

  if (!name || !date || !time) {
    message.textContent = 'Completează toate câmpurile obligatorii.';
    return;
  }

  message.textContent = `Mulțumim, ${name}! Cererea pentru ${guests} persoane a fost înregistrată demonstrativ.`;
  form.reset();
});
