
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


/* =====================================
   2. PHOTO PREVIEW AND VALIDATION
===================================== */

function previewImage(input, preview, maxSize) {

    input.addEventListener("change", function () {

        const file = input.files[0];

        preview.style.display = "none";
        preview.removeAttribute("src");

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            input.value = "";
            return;
        }

        if (file.size > maxSize) {
            alert("File size is too large. Please select a smaller image.");
            input.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            preview.src = event.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);

    });

}

previewImage(photoInput, photoPreview, 5 * 1024 * 1024);
previewImage(signatureInput, signaturePreview, 2 * 1024 * 1024);


/* =====================================
   3. CONSENT AND SUBMIT BUTTON
===================================== */

function updateSubmitButton() {

    submitBtn.disabled = !consent.checked;

}

consent.addEventListener("change", updateSubmitButton);

updateSubmitButton();


/* =====================================
   4. INDIA STATES AND UT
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
   5. BIHAR DISTRICTS
===================================== */

const districts = {

    "Bihar": [

        "Araria",
        "Arwal",
        "Aurangabad",
        "Banka",
        "Begusarai",
        "Bhagalpur",
        "Bhojpur",
        "Buxar",
        "Darbhanga",
        "East Champaran",
        "Gaya",
        "Gopalganj",
        "Jamui",
        "Jehanabad",
        "Kaimur",
        "Katihar",
        "Khagaria",
        "Kishanganj",
        "Lakhisarai",
        "Madhepura",
        "Madhubani",
        "Munger",
        "Muzaffarpur",
        "Nalanda",
        "Nawada",
        "Patna",
        "Purnia",
        "Rohtas",
        "Saharsa",
        "Samastipur",
        "Saran",
        "Sheikhpura",
        "Sheohar",
        "Sitamarhi",
        "Siwan",
        "Supaul",
        "Vaishali",
        "West Champaran"

    ]

};


/* =====================================
   6. COUNTRY / STATE / DISTRICT ELEMENTS
===================================== */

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
   7. ADD OPTIONS TO SELECT
===================================== */

function addOptions(selectElement, items, firstText) {

    selectElement.innerHTML = "";

    const firstOption = document.createElement("option");

    firstOption.value = "";
    firstOption.textContent = firstText;

    selectElement.appendChild(firstOption);

    items.forEach(function (item) {

        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        selectElement.appendChild(option);

    });

}


/* =====================================
   8. COUNTRY CHANGE
===================================== */

country.addEventListener("change", function () {

    const selectedCountry = country.value;

    // Reset state and district

    state.innerHTML = '<option value="">Select State / UT</option>';
    district.innerHTML = '<option value="">Select District</option>';

    state.disabled = true;
    district.disabled = true;

    state.required = false;
    district.required = false;

    otherCountry.required = false;
    otherState.required = false;
    otherDistrict.required = false;

    indiaStateGroup.classList.add("hidden");
    indiaDistrictGroup.classList.add("hidden");

    otherCountryGroup.classList.add("hidden");
    otherStateGroup.classList.add("hidden");
    otherDistrictGroup.classList.add("hidden");

    if (selectedCountry === "India") {

        indiaStateGroup.classList.remove("hidden");
        indiaDistrictGroup.classList.remove("hidden");

        state.required = true;
        district.required = true;

        state.disabled = false;

        addOptions(
            state,
            states,
            "Select State / UT"
        );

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
   9. STATE CHANGE
===================================== */

state.addEventListener("change", function () {

    const selectedState = state.value;

    district.innerHTML = '<option value="">Select District</option>';

    district.disabled = true;

    if (!selectedState) {
        return;
    }

    if (districts[selectedState]) {

        district.disabled = false;

        addOptions(
            district,
            districts[selectedState],
            "Select District"
        );

    }

    else {

        // Other states: ask user to enter district manually

        indiaDistrictGroup.classList.add("hidden");
        otherDistrictGroup.classList.remove("hidden");

        district.required = false;
        otherDistrict.required = true;

    }

});


/* =====================================
   10. COUNTRY RESET DISTRICT INPUT
===================================== */

country.addEventListener("change", function () {

    otherDistrict.value = "";

});


/* =====================================
   11. DATE OF BIRTH
===================================== */

const dob = document.getElementById("dob");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dob.max = `${year}-${month}-${day}`;


/* =====================================
   12. MOBILE NUMBER VALIDATION
===================================== */

const mobileInputs = [
    document.getElementById("mobile"),
    document.getElementById("whatsapp"),
    document.getElementById("emergencyMobile")
];

mobileInputs.forEach(function (input) {

    input.addEventListener("input", function () {

        input.value = input.value
            .replace(/\D/g, "")
            .slice(0, 10);

    });

});


/* =====================================
   13. FORM SUBMISSION
===================================== */

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!form.checkValidity()) {

        form.reportValidity();
        return;

    }

    if (!photoInput.files.length) {

        alert("Please upload your photo.");
        return;

    }

    if (!signatureInput.files.length) {

        alert("Please upload your signature.");
        return;

    }

    message.style.color = "#1d4ed8";

    message.textContent =
        "Your form has passed the validation. Backend connection is required to save your registration.";

});
