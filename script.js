// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form -> opens mail client with prefilled email
function sendEmail(e) {
  e.preventDefault();

  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const subject = encodeURIComponent(`Portfolio Contact — ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
  );

  window.location.href = `mailto:mahmoudabuheiba281@gmail.com?subject=${subject}&body=${body}`;
  return false;
}