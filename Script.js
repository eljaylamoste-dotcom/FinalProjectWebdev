// SKILL BAR ANIMATION

const bars = document.querySelectorAll('.skill-bar');

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      const bar = entry.target;
      bar.style.width = bar.dataset.width + '%';

      observer.unobserve(bar);

    }

  });

});

bars.forEach(bar => {
  observer.observe(bar);
});

// SEND BUTTON EFFECT

const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {

  sendBtn.innerHTML = `
    <i class="fa-solid fa-check"></i>
    Message Sent!`;

  setTimeout(() => {

    sendBtn.innerHTML = `
      <i class="fa-solid fa-paper-plane"></i>
      Send Message`;

  }, 3000);

});