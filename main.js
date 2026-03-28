// dark mode
const themeToggle = document.getElementById("themeToggle")
themeToggle.onclick = () => {
    document.documentElement.classList.toggle("dark")

}

// loading
window.addEventListener("load", function () {

    setTimeout(function () {
        document.getElementById("loader").style.display = "none";
    }, 3000); // مدة اللودينج 3 ثانية

});

// typing animation
const texts = ["Front-End Developer", "Problem Solver"];
let currentText = 0;
let i = 0;
let deleting = false;
const typingSpeed = 200;  // سرعة الكتابة
const deletingSpeed = 150; // سرعة المسح
const delayBetweenWords = 1500; // وقت الانتظار قبل تغيير الكلمة

function typing() {
    const element = document.getElementById("typing");
    const fullText = texts[currentText];

    if (!deleting) {
        element.textContent = fullText.substring(0, i + 1);
        i++;
        if (i === fullText.length) {
            // وصلنا لنهاية الكلمة، استنى قبل ما نمسح
            deleting = true;
            setTimeout(typing, delayBetweenWords);
            return;
        }
    } else {
        element.textContent = fullText.substring(0, i - 1);
        i--;
        if (i === 0) {
            // خلصنا المسح، نغير الكلمة
            deleting = false;
            currentText = (currentText + 1) % texts.length;
        }
    }

    setTimeout(typing, deleting ? deletingSpeed : typingSpeed);
}

// تشغيل الtyping
typing();



// scroll top
const scrollBtn = document.getElementById("scrollTop")
window.onscroll = () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.remove("hidden")
    } else {
        scrollBtn.classList.add("hidden")
    }
}
scrollBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"

    })

}



// mobile menu
const menuBtn = document.getElementById("menuBtn")
const closeMenu = document.getElementById("closeMenu")
const mobileMenu = document.getElementById("mobileMenu")

menuBtn.onclick = () => {
    mobileMenu.style.right = "0"
}
closeMenu.onclick = () => {
    mobileMenu.style.right = "-100%"
}

// اختر كل anchor tags جوه المنيو
const menuLinks = mobileMenu.querySelectorAll("a")
menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        // لما تضغطي على أي لينك، المنيو يغلق
        mobileMenu.style.right = "-100%"
    })
})

// projects
const buttons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");
buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => {
            btn.classList.remove("bg-[#8B5A2B]", "text-white");
            btn.classList.add("bg-[#E6D5C3]");
            btn.classList.add("dark:bg-[#1E1E1E]");
        });

        button.classList.add("bg-[#8B5A2B]","text-white");

        let filter = button.getAttribute("data-filter");

        projects.forEach(project => {

            if (filter === "all") {
                project.style.display = "block";
            }
            else if (project.classList.contains(filter)) {
                project.style.display = "block";
            }
            else {
                project.style.display = "none";
            }

        });

    });

});


// education
const timeline = document.getElementById("timeline");
const progress = document.getElementById("progress");

window.addEventListener("scroll", () => {
    const rect = timeline.getBoundingClientRect();
    const height = timeline.offsetHeight;
    const windowHeight = window.innerHeight;

    let scroll = windowHeight - rect.top;
    let percent = (scroll / height) * 100;

    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;

    progress.style.height = percent + "%";
});


// form validation
document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    // input value
    var namee = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var message = document.getElementById("message").value.trim();

    // errors
    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var phoneError = document.getElementById("phone-error");
    var messageError = document.getElementById("message-error");

    var valid = true;

    // Name validation (10:50)
    if (namee === "") {
        nameError.textContent = "Please Enter Your Name.";
        nameError.classList.remove("hidden");
        valid = false;
    } else if (namee.length < 10 || namee.length > 50) {
        nameError.textContent = "Name Must Be 10:50 Characters.";
        nameError.classList.remove("hidden");
        valid = false;
    } else {
        nameError.classList.add("hidden");
    }

    // Email validation
    if (email === "") {
        emailError.textContent = "Please Enter Your Email.";
        emailError.classList.remove("hidden");
        valid = false;
    } else {
        emailError.classList.add("hidden");
    }

    // Phone validation (11:50)
    if (phone === "") {
        phoneError.textContent = "Please Enter Your Phone Number.";
        phoneError.classList.remove("hidden");
        valid = false;
    } else if (phone.length < 11 || phone.length > 50) {
        phoneError.textContent = "Phone Must Be 11:50 Characters.";
        phoneError.classList.remove("hidden");
        valid = false;
    } else {
        phoneError.classList.add("hidden");
    }

    // Message validation (min 5)
    if (message !== "" && message.length < 5) {
        messageError.textContent = "Message Must Be At Least 5 Characters.";
        messageError.classList.remove("hidden");
        valid = false;
    } else {
        messageError.classList.add("hidden");
    }

    // If all valid, submit
    if (valid) {
        alert("Form submitted successfully!");

        // Clear form inputs
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("message").value = "";
    }
});
