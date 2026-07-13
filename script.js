
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
    menu.classList.toggle("active");
});

const navLinks = document.querySelectorAll("#menu a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        menu.classList.remove("active");
    });
});

const pageSelect = document.getElementById("pageSelect");

pageSelect.addEventListener("change", function () {
    if (this.value) {
        location.href = this.value;
        menu.classList.remove("active");
        this.selectedIndex = 0;
    }
});



function validate() {

    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    // Phone validation
    if (phone === "") {
        alert("Phone number is required.");
        return false;
    }

    /*if (!/^[6-9][0-9]{9}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number.");
        return false;
    }*/

    // Email validation
    if (email === "") {
        alert("Email is required.");
        return false;
    }

    // Message validation
    if (message === "") {
        alert("Message is required.");
        return false;
    }

    alert("Form submitted successfully!");

    document.getElementById("contactForm").reset();

    return false;    
}


let slides = document.querySelectorAll(".slide");

let index = 0;

function showSlide(i){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[i].classList.add("active");
}

function nextSlide(){

    index++;

    if(index>=slides.length){
        index=0;
    }

    showSlide(index);
}

function prevSlide(){

    index--;

    if(index<0){
        index=slides.length-1;
    }

    showSlide(index);
}

document.querySelector(".next").addEventListener("click",nextSlide);

document.querySelector(".prev").addEventListener("click",prevSlide);

// Auto slide every 5 seconds
setInterval(nextSlide,5000);


document.getElementById("subscribeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (this.checkValidity()) {
        let msg = document.getElementById("subscribeMsg");
        msg.innerHTML = "Thank you for subscribing!";
        msg.style.display = "block";
        this.reset();
    } else {
        this.reportValidity();
    }
});
