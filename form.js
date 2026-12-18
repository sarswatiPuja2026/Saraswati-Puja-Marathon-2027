
/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const form = document.getElementById("marathonForm");

const photoInput = document.getElementById("participantPhoto");
const signatureInput = document.getElementById("participantSignature");

const photoPreview = document.getElementById("photoPreview");
const signaturePreview = document.getElementById("signaturePreview");

const consent = document.getElementById("consent");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

const country = document.getElementById("country");
const state = document.getElementById("state");
const district = document.getElementById("district");

const indiaStateGroup = document.getElementById("indiaStateGroup");
const indiaDistrictGroup = document.getElementById("indiaDistrictGroup");

const otherCountryGroup = document.getElementById("otherCountryGroup");
const otherStateGroup = document.getElementById("otherStateGroup");
const otherDistrictGroup = document.getElementById("otherDistrictGroup");

const otherCountry = document.getElementById("otherCountry");
const otherState = document.getElementById("otherState");
const otherDistrict = document.getElementById("otherDistrict");


/* =====================================
   2. INDIAN STATES AND UTs
===================================== */

const states = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
];


/* =====================================
   3. BIHAR DISTRICTS
===================================== */

const biharDistricts = [
    "Araria", "Arwal", "Aurangabad", "Banka",
    "Begusarai", "Bhagalpur", "Bhojpur", "Buxar",
    "Darbhanga", "East Champaran", "Gaya",
    "Gopalganj", "Jamui", "Jehanabad", "Kaimur",
    "Katihar", "Khagaria", "Kishanganj",
    "Lakhisarai", "Madhepura", "Madhubani",
    "Munger", "Muzaffarpur", "Nalanda", "Nawada",
    "Patna", "Purnia", "Rohtas", "Saharsa",
    "Samastipur", "Saran", "Sheikhpura",
    "Sheohar", "Sitamarhi", "Siwan", "Supaul",
    "Vaishali", "West Champaran"
];


/* =====================================
   4. POPULATE STATES
===================================== */

states.forEach(function (item) {
    const option = document.createElement("option");

    option.value = item;
    option.textContent = item;

    state.appendChild(option);
});


/* =====================================
   5. POPULATE BIHAR DISTRICTS
===================================== */

function loadBiharDistricts() {

    district.innerHTML =
        '<option value="">Select District</option>';

    biharDistricts.forEach(function (item) {

        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        district.appendChild(option);

    });

    district.disabled = false;
}


/* =====================================
   6. COUNTRY CHANGE
===================================== */

country.addEventListener("change", function () {

    const selectedCountry = country.value;

    // Reset location fields

    state.value = "";
    district.value = "";

    otherCountry.value = "";
    otherState.value = "";
    otherDistrict.value = "";

    indiaStateGroup.classList.add("hidden");
    indiaDistrictGroup.classList.add("hidden");

    otherCountryGroup.classList.add("hidden");
    otherStateGroup.classList.add("hidden");
    otherDistrictGroup.classList.add("hidden");

    state.required = false;
    district.required = false;

    state.disabled = true;
    district.disabled = true;

    otherCountry.required = false;
    otherState.required = false;
    otherDistrict.required = false;

    if (selectedCountry === "India") {

        indiaStateGroup.classList.remove("hidden");

        state.disabled = false;
        state.required = true;

    }

    else if (selectedCountry === "Other") {

        otherCountryGroup.classList.remove("hidden");
        otherStateGroup.classList.remove("hidden");
        otherDistrictGroup.classList.remove("hidden");

        otherCountry.required = true;
        otherState.required = true;
        otherDistrict.required = true;

    }

});


/* =====================================
   7. STATE CHANGE
===================================== */

state.addEventListener("change", function () {

    const selectedState = state.value;

    district.innerHTML =
        '<option value="">Select District</option>';

    district.disabled = true;
    district.required = false;

    indiaDistrictGroup.classList.add("hidden");
    otherDistrictGroup.classList.add("hidden");

    otherDistrict.value = "";
    otherDistrict.required = false;

    if (selectedState === "Bihar") {

        indiaDistrictGroup.classList.remove("hidden");

        loadBiharDistricts();

        district.required = true;

    }

    else if (selectedState !== "") {

        // Other Indian states: district entered manually

        otherDistrictGroup.classList.remove("hidden");

        otherDistrict.required = true;

    }

});


/* =====================================
   8. PHOTO PREVIEW AND VALIDATION
===================================== */

photoInput.addEventListener("change", function () {

    const file = photoInput.files[0];

    photoPreview.style.display = "none";
    photoPreview.src = "";

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload JPG, PNG or WEBP photo.");

        photoInput.value = "";
        return;

    }

    if (file.size > 5 * 1024 * 1024) {

        alert("Photo size must be less than 5 MB.");

        photoInput.value = "";
        return;

    }

    photoPreview.src = URL.createObjectURL(file);
    photoPreview.style.display = "block";

});


/* =====================================
   9. SIGNATURE PREVIEW AND VALIDATION
===================================== */

signatureInput.addEventListener("change", function () {

    const file = signatureInput.files[0];

    signaturePreview.style.display = "none";
    signaturePreview.src = "";

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please upload signature in JPG or PNG format.");

        signatureInput.value = "";
        return;

    }

    if (file.size > 2 * 1024 * 1024) {

        alert("Signature size must be less than 2 MB.");

        signatureInput.value = "";
        return;

    }

    signaturePreview.src = URL.createObjectURL(file);
    signaturePreview.style.display = "block";

});


/* =====================================
   10. CONSENT CHECKBOX
===================================== */

consent.addEventListener("change", function () {

    submitBtn.disabled = !consent.checked;

});



/* =====================================
   11. GOOGLE SHEET CONNECTION
===================================== */

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwM9vuPd6raTfO9Flqzs8xxNcmSVTmZ9sqcAmYFKiNFHRt3Rk4pLUVdBHFc2GfbmAM4OA/exec";

function convertFileToBase64(file) {
    return new Promise(function (resolve, reject) {

        const reader = new FileReader();

        reader.onload = function () {
            const base64 = reader.result.split(",")[1];
            resolve({
                name: file.name,
                type: file.type,
                data: base64
            });
        };

        reader.onerror = reject;

        reader.readAsDataURL(file);
    });
}

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    message.textContent = "Please wait...";

    try {

        const photoFile = photoInput.files[0];
        const signatureFile = signatureInput.files[0];

        const photoData = await convertFileToBase64(photoFile);
        const signatureData = await convertFileToBase64(signatureFile);

        const selectedGender =
            document.querySelector('input[name="gender"]:checked');

        const selectedCountry = country.value;

        const formData = {

            fullName: document.getElementById("fullName").value,
            fatherName: document.getElementById("fatherName").value,
            dob: document.getElementById("dob").value,

            gender: selectedGender ? selectedGender.value : "",

            mobile: document.getElementById("mobile").value,
            whatsapp: document.getElementById("whatsapp").value,
            email: document.getElementById("email").value,

            country: selectedCountry,

            state: selectedCountry === "India"
                ? state.value
                : document.getElementById("otherState").value,

            district: selectedCountry === "India"
                ? (state.value === "Bihar"
                    ? district.value
                    : otherDistrict.value)
                : otherDistrict.value,

            city: document.getElementById("city").value,
            address: document.getElementById("address").value,

            emergencyName: document.getElementById("emergencyName").value,
            emergencyMobile: document.getElementById("emergencyMobile").value,

            relationship: document.getElementById("relationship").value,
            guardianName: document.getElementById("guardianName").value,

            previousExperience:
                document.getElementById("experience").value,

            consent: consent.checked,

            photo: photoData,
            signature: signatureData
        };

        await fetch(SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(formData)
        });

        message.textContent =
            "Request sent. Please verify your registration in Google Sheet.";

        message.style.color = "green";

        submitBtn.textContent = "Request Sent";

    } catch (error) {

        message.textContent =
            "Unable to send registration. Please try again.";

        message.style.color = "red";

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Registration";

        console.error(error);

    }

});
git status