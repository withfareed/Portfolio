// Scroll reveal
const items = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

items.forEach(el => observer.observe(el));

// Skill click animation
document.querySelectorAll(".skill").forEach(skill => {
  skill.addEventListener("click", () => {
    skill.style.transform = "scale(0.9)";
    setTimeout(() => skill.style.transform = "", 200);
  });
});

/* =========================
   TYPING EFFECT (REPEAT)
========================= */

const typingText = document.getElementById("typing-text");

const text = "UI/UX Designer, Front-End Developer";

let index = 0;
let isDeleting = false;

const typingSpeed = 75;
const deletingSpeed = 50;
const waitAfterTyping = 800;

function typingLoop() {
  if (!isDeleting) {
    // Typing
    typingText.textContent = text.substring(0, index + 1);
    index++;

    if (index === text.length) {
      setTimeout(() => isDeleting = true, waitAfterTyping);
    }
  } else {
    // Deleting
    typingText.textContent = text.substring(0, index - 1);
    index--;

    if (index === 0) {
      isDeleting = false;
    }
  }

  setTimeout(
    typingLoop,
    isDeleting ? deletingSpeed : typingSpeed
  );
}

// START
typingLoop();
// PREMIUM INTRO CONTROL
document.body.classList.add("intro-active");

window.addEventListener("load", () => {
  setTimeout(() => {
    const intro = document.getElementById("intro-overlay");
    intro.classList.add("hide");
    document.body.classList.remove("intro-active");

    setTimeout(() => intro.remove(), 1200);
  }, 3500);
});
