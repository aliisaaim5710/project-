// 1. Phone menu: open and close
const nav = document.querySelector("nav");
document.querySelector("#menu").onclick = () => nav.classList.toggle("open");
nav.querySelectorAll("div a").forEach(link => link.onclick = () => nav.classList.remove("open"));

// 2. Scroll animation: add the class "show" when an element enters the screen
const watcher = new IntersectionObserver(items => items.forEach(item => {
  if (item.isIntersecting) item.target.classList.add("show");
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => watcher.observe(el));

// 3. Booking form: write the message, then open WhatsApp with it
const form = document.querySelector("form");
if (form) {
  const message = () => `Assalam o Alaikum, I want to book a court at AU Sports Complex.

Name: ${form.name.value}
Student ID: ${form.studentId.value}
Game: ${form.game.value}
Players: ${form.players.value}
Date: ${form.date.value}
Time: ${form.time.value} (40 minutes)

Please confirm if this slot is available.`;

  const preview = () => document.querySelector("#preview").textContent = message();

  // Links like book.html?game=Futsal select that game automatically
  const game = new URLSearchParams(location.search).get("game");
  if (game) form.game.value = game;

  form.oninput = preview;
  preview();

  form.onsubmit = event => {
    event.preventDefault();
    location.href = "https://wa.me/923455900407?text=" + encodeURIComponent(message());
  };
}
