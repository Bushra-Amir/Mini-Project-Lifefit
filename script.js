// Force Hero Carousel Auto-Slide
document.addEventListener("DOMContentLoaded", function () {
    const heroCarouselElement = document.querySelector('#heroCarousel');
    
    if (heroCarouselElement) {
        // Bootstrap Carousel Instance Initialize
        const carouselInstance = new bootstrap.Carousel(heroCarouselElement, {
            interval: 3000, // Har 3 second baad slide change hogi
            ride: 'carousel',
            touch: true,    // Mobile swipe support
            pause: false    // Hover karne par bhi auto-slide chalti rahegi
        });

        // Force Auto Cycling
        carouselInstance.cycle();
    }
});



// Navbar Shadow on Scroll

window.addEventListener("scroll", function () {

    const navbar =
        document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 0 25px #00ffff";

    }
    else {

        navbar.style.boxShadow =
            "0 0 10px #00ffff33";

    }

});

// Card Hover Animation

const cards =
    document.querySelectorAll(".fit-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateY(0px)";

    });

});

// Smooth Fade Animation

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    });

const hiddenElements =
    document.querySelectorAll(".fit-card, .trainer-card, .bmi-box");

hiddenElements.forEach((el) =>
    observer.observe(el));
// Counter Animation

const counters =
    document.querySelectorAll(".counter");


counters.forEach(counter => {


    counter.innerText = "0";


    const updateCounter = () => {


        const target =
            +counter.getAttribute("data-target");


        const count =
            +counter.innerText;


        const increment =
            target / 100;



        if (count < target) {

            counter.innerText =
                Math.ceil(count + increment);

            setTimeout(updateCounter, 30);

        }

        else {

            counter.innerText =
                target + "+";

        }


    };


    updateCounter();


});
function checkHeartRate() {

    let rate = parseInt(document.getElementById("heartRate").value);
    let result = document.getElementById("heartResult");

    if (isNaN(rate) || rate <= 0) {
        result.innerHTML = "⚠ Please enter a valid heart rate.";
        result.style.color = "yellow";
        return;
    }

    // Low Heart Rate
    if (rate < 60) {
        result.innerHTML = "💙 Low Heart Rate (Bradycardia)";
        result.style.color = "#00BFFF";
    }

    // Normal Heart Rate
    else if (rate >= 60 && rate <= 100) {
        result.innerHTML = "✅ Normal Heart Rate";
        result.style.color = "#00FF66";
    }

    // High Heart Rate
    else if (rate >= 101 && rate <= 140) {
        result.innerHTML = "🟠 High Heart Rate (Tachycardia)";
        result.style.color = "#FFA500";
    }

    // Very High Heart Rate
    else {
        result.innerHTML = "🔴 Very High Heart Rate";
        result.style.color = "#FF3333";
    }

}


function checkBP() {

    let sys = parseInt(document.getElementById("systolic").value);
    let dia = parseInt(document.getElementById("diastolic").value);

    let result = document.getElementById("bpResult");

    if (isNaN(sys) || isNaN(dia)) {
        result.innerHTML = "⚠ Please enter both values.";
        result.style.color = "yellow";
        return;
    }

    // Low Blood Pressure
    if (sys < 90 || dia < 60) {
        result.innerHTML = "🔵 Low Blood Pressure";
        result.style.color = "#00BFFF";
    }

    // Normal
    else if (sys >= 90 && sys <= 119 && dia >= 60 && dia <= 79) {
        result.innerHTML = "✅ Normal Blood Pressure";
        result.style.color = "#00FF66";
    }

    // Elevated
    else if (sys >= 120 && sys <= 129 && dia < 80) {
        result.innerHTML = "🟡 Elevated Blood Pressure";
        result.style.color = "#FFD700";
    }

    // High BP Stage 1
    else if ((sys >= 130 && sys <= 139) || (dia >= 80 && dia <= 89)) {
        result.innerHTML = "🟠 High Blood Pressure (Stage 1)";
        result.style.color = "#FFA500";
    }

    // High BP Stage 2
    else if (sys >= 140 || dia >= 90) {
        result.innerHTML = "🔴 High Blood Pressure (Stage 2)";
        result.style.color = "#FF3333";
    }

    // Hypertensive Crisis
    else if (sys >= 180 || dia >= 120) {
        result.innerHTML = "🚨 Hypertensive Crisis (Seek Emergency Care)";
        result.style.color = "red";
    }

}

// feedback
    

    const modal = document.getElementById('thankYouModal');
    const modalText = document.getElementById('modalText');
    const closeBtn = document.getElementById('closeBtn');

    // 1. Feedback Button Click
    const feedbackBtn = document.querySelector('.feedback-btn');
    if (feedbackBtn) {
        feedbackBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modalText.textContent = "Your feedback has been successfully submitted."; // Feedback ke liye text
            modal.style.display = 'flex';
        });
    }

    // 2. Contact Send Message Button Click
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modalText.textContent = "Your message has been successfully sent."; // Contact ke liye text
            modal.style.display = 'flex';
        });
    }

    // Pop-up close karne ke liye
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
