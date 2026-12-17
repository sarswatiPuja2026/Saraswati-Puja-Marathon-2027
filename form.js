
/* =====================================
   1. ELEMENT SELECTION
===================================== */

const form = document.getElementById("marathonForm");

const consent = document.getElementById("consent");

const submitBtn = document.getElementById("submitBtn");

const message = document.getElementById("message");

const photoInput = document.getElementById("participantPhoto");

const photoPreview = document.getElementById("photoPreview");


/* =====================================
   2. GOOGLE APPS SCRIPT URL
===================================== */

// Apna Google Apps Script Web App URL yahan paste karein

const SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";


/* =====================================
   3. CONSENT CHECKBOX VALIDATION
===================================== */

consent.addEventListener("change", function () {

    submitBtn.disabled = !this.checked;

});


/* =====================================
   4. MOBILE NUMBER VALIDATION
===================================== */

function validateMobile(number) {

    const pattern = /^[6-9][0-9]{9}$/;

    return pattern.test(number);

}


/* =====================================
   5. AGE CALCULATION
===================================== */

function calculateAge(dob) {

    const birthDate = new Date(dob);

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
        today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
         today.getDate() < birthDate.getDate())
    ) {

        age--;

    }

    return age;

}


/* =====================================
   6. PHOTO UPLOAD VALIDATION
===================================== */

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    // Remove old preview
    photoPreview.removeAttribute("src");

    photoPreview.style.display = "none";

    if (!file) {
        return;
    }


    // Check image format
    if (!file.type.startsWith("image/")) {

        alert("Please select a valid image file.");

        this.value = "";

        return;

    }


    // Maximum 5 MB
    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {

        alert("Photo size must be less than 5 MB.");

        this.value = "";

        return;

    }


    // Show photo preview
    const imageURL = URL.createObjectURL(file);

    photoPreview.src = imageURL;

    photoPreview.style.display = "block";

});


/* =====================================
   7. PHOTO TO BASE64 CONVERSION
===================================== */

function convertPhotoToBase64(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = function () {

            const base64 = reader.result.split(",")[1];

            resolve(base64);

        };

        reader.onerror = function () {

            reject(new Error("Unable to read photo."));

        };

        reader.readAsDataURL(file);

    });

}


/* =====================================
   8. FORM SUBMISSION
===================================== */

form.addEventListener("submit", async function (e) {

    e.preventDefault();


    // Consent Validation
    if (!consent.checked) {

        alert("Please accept the Medical Disclaimer first.");

        return;

    }


    // Get Form Values

    const fullName =
        document.getElementById("fullName").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const whatsapp =
        document.getElementById("whatsapp").value.trim();

    const emergencyMobile =
        document.getElementById("emergencyMobile").value.trim();

    const dob =
        document.getElementById("dob").value;

    const guardianName =
        document.getElementById("guardianName").value.trim();


    // Mobile Validation

    if (!validateMobile(mobile)) {

        alert("Please enter a valid 10 digit mobile number.");

        document.getElementById("mobile").focus();

        return;

    }


    // WhatsApp Validation

    if (
        whatsapp !== "" &&
        !validateMobile(whatsapp)
    ) {

        alert("Please enter a valid WhatsApp number.");

        document.getElementById("whatsapp").focus();

        return;

    }


    // Emergency Mobile Validation

    if (!validateMobile(emergencyMobile)) {

        alert("Please enter a valid emergency contact number.");

        document.getElementById("emergencyMobile").focus();

        return;

    }


    // Date of Birth Validation

    const birthDate = new Date(dob);

    if (
        !dob ||
        isNaN(birthDate.getTime()) ||
        birthDate > new Date()
    ) {

        alert("Please enter a valid date of birth.");

        document.getElementById("dob").focus();

        return;

    }


    // Age Validation

    const age = calculateAge(dob);

    if (age < 0) {

        alert("Invalid date of birth.");

        return;

    }


    // Guardian Validation

    if (age < 18 && guardianName === "") {

        alert(
            "Parent / Guardian Name is required for participants under 18."
        );

        document.getElementById("guardianName").focus();

        return;

    }


    // Photo Validation

    const photo = photoInput.files[0];

    if (photo) {

        if (!photo.type.startsWith("image/")) {

            alert("Please select a valid image.");

            return;

        }

        if (photo.size > 5 * 1024 * 1024) {

            alert("Photo size must be less than 5 MB.");

            return;

        }

    }


    // Google Apps Script URL Validation

    if (
        SCRIPT_URL.includes("PASTE_YOUR") ||
        SCRIPT_URL.trim() === ""
    ) {

        alert("Please configure Google Apps Script URL first.");

        return;

    }


    // Disable Submit Button

    submitBtn.disabled = true;

    submitBtn.textContent = "Submitting...";

    message.textContent = "";


    try {

        // Collect Form Data

        const formData = new FormData(form);

        const data = Object.fromEntries(formData.entries());


        // Remove File Object

        delete data.participantPhoto;


        // Additional Registration Data

        data.raceDistance = "5 KM";

        data.consent = "Accepted";

        data.age = age;

        data.submissionDate = new Date().toISOString();


        // Photo Conversion

        if (photo) {

            data.photoName = photo.name;

            data.photoType = photo.type;

            data.photoBase64 =
                await convertPhotoToBase64(photo);

        } else {

            data.photoName = "";

            data.photoType = "";

            data.photoBase64 = "";

        }


        // Send Data to Google Apps Script

        await fetch(SCRIPT_URL, {

            method: "POST",

            mode: "no-cors",

            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },

            body: JSON.stringify(data)

        });


        // Success Message
        // no-cors cannot confirm actual server-side success

        message.style.color = "green";

        message.textContent =
            "Registration request sent. Please verify your registration.";

        form.reset();

        photoPreview.removeAttribute("src");

        photoPreview.style.display = "none";


    } catch (error) {

        // Error Message

        message.style.color = "red";

        message.textContent =
            "Something went wrong. Please try again.";

        console.error("Submission Error:", error);

    } finally {

        // Reset Submit Button

        submitBtn.textContent = "Submit Registration";

        submitBtn.disabled = !consent.checked;

    }

});
