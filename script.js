// Smooth scroll from hero to timeline
function scrollToTimeline() {
  document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
}

// Countdown to August 24
function countdown() {
  const dueDate = new Date("August 24, 2026").getTime();
  const now = new Date().getTime();
  const distance = dueDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  document.getElementById("countdown").innerHTML = days + " days";
}
setInterval(countdown, 1000);

// Scroll reveal effect for timeline
const items = document.querySelectorAll('.timeline-item');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  items.forEach(item => {
    const boxTop = item.getBoundingClientRect().top;
    if(boxTop < triggerBottom) {
      item.classList.add('show');
    }
  });
});

// Popup Letter
const openLetter = document.getElementById("openLetter");
const popup = document.getElementById("letterPopup");
const closePopup = document.getElementById("closePopup");

openLetter.onclick = () => popup.style.display = "block";
closePopup.onclick = () => popup.style.display = "none";
window.onclick = (event) => {
  if (event.target == popup) popup.style.display = "none";
};
