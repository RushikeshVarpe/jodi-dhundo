
// ====================================
// VIVAHCONNECT - JAVASCRIPT
// ====================================

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// MODAL FUNCTIONS

function openModal(id) {
    document.getElementById(id).classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal(id) {
    document.getElementById(id).classList.remove("active");
    document.body.style.overflow = "";
}

function switchModal(current, next) {
    closeModal(current);
    openModal(next);
}

// Close modal when clicking outside

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
});

// Close modal using Escape

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal.active").forEach(modal => {
            modal.classList.remove("active");
        });
        document.body.style.overflow = "";
    }
});


// TOAST MESSAGE

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}


// PROFILE FAVORITES

function toggleFavorite(button) {
    button.classList.toggle("active");

    if (button.classList.contains("active")) {
        button.textContent = "♥";
        showToast("Profile added to your favorites!");
    } else {
        button.textContent = "♡";
        showToast("Profile removed from favorites.");
    }
}


// SEND INTEREST

function sendInterest(button) {
    button.textContent = "Interest Sent ✓";
    button.style.background = "#168d4e";
    button.style.color = "#ffffff";
    button.disabled = true;

    showToast("Interest submitted! Demo mode only.");
}


// PROFILE SEARCH FILTER

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const gender = document.getElementById("gender").value;
    const ageRange = document.getElementById("age").value;
    const religion = document.getElementById("religion").value;
    const location = document.getElementById("location").value;

    const [minAge, maxAge] = ageRange.split("-").map(Number);

    const profiles = document.querySelectorAll(".profile-card");

    let visibleCount = 0;

    profiles.forEach(profile => {
        const profileGender = profile.dataset.gender;
        const profileAge = Number(profile.dataset.age);
        const profileReligion = profile.dataset.religion;
        const profileLocation = profile.dataset.location;

        const genderMatch = profileGender === gender;

        const ageMatch = profileAge >= minAge &&
                         profileAge <= maxAge;

        const religionMatch = religion === "All" ||
                             profileReligion === religion;

        const locationMatch = location === "All" ||
            profileLocation === location ||
            (location === "Maharashtra" &&
             profileLocation === "Mumbai");

        const matches = genderMatch &&
                        ageMatch &&
                        religionMatch &&
                        locationMatch;

        profile.style.display = matches ? "block" : "none";

        if (matches) visibleCount++;
    });

    document.getElementById("noResults").hidden = visibleCount > 0;

    document.getElementById("matches").scrollIntoView({
        behavior: "smooth"
    });

    showToast(visibleCount + " matching profile(s) found.");
});


// RESET SEARCH

function resetFilters() {
    searchForm.reset();

    document.querySelectorAll(".profile-card").forEach(profile => {
        profile.style.display = "block";
    });

    document.getElementById("noResults").hidden = true;

    showToast("Showing all available demo profiles.");
}


// LOGIN FORM

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    showToast("Login demo: Connect a backend to authenticate users.");

    this.reset();
    closeModal("loginModal");
});


// SIGNUP FORM

document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault();

    showToast("Demo registration successful! Complete backend integration for real accounts.");

    this.reset();
    closeModal("signupModal");

    openModal("profileModal");
});


// PROFILE PHOTO PREVIEW

const photoUpload = document.getElementById("photoUpload");
const photoPreview = document.getElementById("photoPreview");

let selectedPhotoURL = null;

photoUpload.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Please select a valid image.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        showToast("Image must be smaller than 5 MB.");
        this.value = "";
        return;
    }

    if (selectedPhotoURL) {
        URL.revokeObjectURL(selectedPhotoURL);
    }

    selectedPhotoURL = URL.createObjectURL(file);

    photoPreview.src = selectedPhotoURL;
    photoPreview.hidden = false;
});


// SAVE PROFILE - FRONTEND DEMO

document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const profileName = document.getElementById("profileName").value;

    showToast("Profile created for " + profileName + "! Demo mode.");

    this.reset();

    photoPreview.hidden = true;
    photoPreview.removeAttribute("src");

    if (selectedPhotoURL) {
        URL.revokeObjectURL(selectedPhotoURL);
        selectedPhotoURL = null;
    }

    closeModal("profileModal");
});


// SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".profile-card, .step-card, .success-content, .success-image"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});


// PREVENT FORM DEFAULT SUBMISSION
// All demo forms are handled through JavaScript.
