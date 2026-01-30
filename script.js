const messages = [
  "This moment is small compared to the life you will live.",
  "You are more than a result sheet.",
  "Even strong people have heavy days.",
  "No matter what happens today, your story is still beautifully unfolding.",
  "Someone believes in you deeply — and always will.",
  "Your future is not cancelled. It’s just taking a different route.",
  "You are doing your best. That matters."
];

function showMessage() {
  const box = document.getElementById('message');
  const random = messages[Math.floor(Math.random() * messages.length)];
  box.textContent = random;
}

function celebrate() {
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
    confetti.style.animationDuration = 2 + Math.random() * 3 + 's';
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }
}