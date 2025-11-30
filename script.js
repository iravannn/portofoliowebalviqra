/* -------------------------------------------------
   Smooth Scroll (halus & tidak konflik)
-------------------------------------------------- */
document.querySelectorAll('a[href^="#"], .btn').forEach(link => {
    link.addEventListener('click', e => {
        const targetID = link.getAttribute("href");

        if (targetID.startsWith("#")) {
            e.preventDefault();
            document.querySelector(targetID)
                .scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* -------------------------------------------------
   Navbar Blur + Glow saat Scroll
-------------------------------------------------- */
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    const scrolled = window.scrollY > 60;
    header.classList.toggle("nav-active", scrolled);
});


/* -------------------------------------------------
   Reveal Animation (super halus, pakai observer)
-------------------------------------------------- */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach(el => {
    observer.observe(el);
});


/* -------------------------------------------------
   WhatsApp Form Sender
-------------------------------------------------- */
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;

    const whatsappMessage = `
Halo! Saya ingin menghubungi anda.

Nama: ${name}
Email: ${email}
Pesan: ${message}
    `;

    const url = `https://wa.me/6289510754063?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank");
});
