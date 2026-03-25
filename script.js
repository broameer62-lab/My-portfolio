// Blob cursor follow effect
const blob = document.getElementById("blob");

document.body.onpointermove = event => { 
  const { clientX, clientY } = event;
  
  blob.style.left = `${clientX}px`;
  blob.style.top = `${clientY}px`;
};

// Portfolio Data
const projects = [
    {
        title: "Neon Cyber Poster",
        tag: "Graphic Design / PSD",
        desc: "A highly detailed, modern graphic design poster showcasing glowing neon elements.",
        image: "assets/1.png"
    },
    {
        title: "Finance Dashboard UI",
        tag: "UI/UX / PSD",
        desc: "A sleek, modern dark mode UI dashboard mockup with glassmorphism.",
        image: "assets/2.png"
    },
    {
        title: "Lux Brand Identity",
        tag: "Branding / PSD",
        desc: "High-end brand identity featuring elegant typography and subtle gold foil.",
        image: "assets/3.png"
    }
];

// Inject Portfolio Cards
const grid = document.getElementById("portfolio-grid");

projects.forEach(proj => {
    const card = document.createElement("div");
    card.className = "card";
    
    card.innerHTML = `
        <div class="img-wrapper">
            <img src="${proj.image}" alt="${proj.title}" class="card-img" onerror="this.src='https://via.placeholder.com/600x400/111/333?text=Project+Placeholder'">
        </div>
        <div class="card-content">
            <span class="card-tag">${proj.tag}</span>
            <h3 class="card-title">${proj.title}</h3>
            <p class="card-desc">${proj.desc}</p>
        </div>
    `;
    
    grid.appendChild(card);
});

// Form submission mock
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = 'Sending...';
    btn.style.opacity = '0.7';
    
    setTimeout(() => {
        btn.innerText = 'Sent Successfully!';
        btn.style.background = '#10b981';
        btn.style.borderColor = '#10b981';
        e.target.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.style.opacity = '1';
        }, 3000);
    }, 1500);
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll('.card, .section-header, .contact-inner');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const options = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver(revealCallback, options);

revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
    observer.observe(el);
});
