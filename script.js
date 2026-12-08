const welcomeGate = document.querySelector('#welcome-gate');
const welcomeOpenButton = document.querySelector('#welcome-open');
const invitationContent = document.querySelector('#invitation-content');

if (welcomeGate && welcomeOpenButton && invitationContent) {
  document.body.classList.add('invitation-locked');
  welcomeOpenButton.focus();

  const openInvitation = () => {
    welcomeOpenButton.disabled = true;
    welcomeGate.classList.add('is-opening');
    invitationContent.inert = false;
    document.body.classList.remove('invitation-locked');

    window.setTimeout(() => {
      welcomeGate.hidden = true;
      document.querySelector('#home h1')?.focus({ preventScroll: true });
    }, 850);
  };

  welcomeOpenButton.addEventListener('click', openInvitation);
  welcomeGate.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') openInvitation();
  });
}

const items = document.querySelectorAll('.programme-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

items.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 55, 330)}ms`;
  observer.observe(item);
});
