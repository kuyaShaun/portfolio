// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(10, 15, 26, 0.95)"
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)"
  } else {
    navbar.style.backgroundColor = "rgba(10, 15, 26, 0.8)"
    navbar.style.boxShadow = "none"
  }
})

// Contact Form Handling
const contactForm = document.getElementById("contactForm")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const subject = document.getElementById("subject").value
  const message = document.getElementById("message").value

  // Simple form validation
  if (name && email && subject && message) {
    // Show success message
    alert("Thank you for your message! I will get back to you soon.")
    contactForm.reset()
  }
})

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in")
    }
  })
}, observerOptions)

// Apply animations to sections
document.querySelectorAll(".project-card, .skill-card, .contact-card, .experience-card, .tech-item").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(el)
})

// Add animation class
document.head.insertAdjacentHTML(
  "beforeend",
  `
  <style>
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`,
)

// Skill bar animation
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll(".skill-progress")
        progressBars.forEach((bar) => {
          const width = bar.style.width
          bar.style.width = "0"
          setTimeout(() => {
            bar.style.width = width
          }, 200)
        })
      }
    })
  },
  { threshold: 0.3 },
)

const skillsSection = document.querySelector(".skills-grid")
if (skillsSection) {
  skillObserver.observe(skillsSection)
}

// Typing effect for hero title (optional enhancement)
const heroGreeting = document.querySelector(".hero-greeting")
if (heroGreeting) {
  const text = heroGreeting.textContent
  heroGreeting.textContent = ""
  let i = 0
  const typeWriter = () => {
    if (i < text.length) {
      heroGreeting.textContent += text.charAt(i)
      i++
      setTimeout(typeWriter, 50)
    }
  }
  setTimeout(typeWriter, 500)
}
