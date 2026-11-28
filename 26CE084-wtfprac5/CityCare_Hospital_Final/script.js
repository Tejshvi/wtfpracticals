// ==========================================
// CITYCARE HOSPITAL
// PATIENT REGISTRATION FORM
// ==========================================

// Get form elements
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const dob = document.getElementById("dob");
const bloodGroup = document.getElementById("bloodGroup");
const address = document.getElementById("address");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const documentFile = document.getElementById("document");
const terms = document.getElementById("terms");

const successMessage = document.getElementById("successMessage");
const passwordStrength = document.getElementById("passwordStrength");

// ==========================================
// REGULAR EXPRESSIONS
// ==========================================

// Allows letters, spaces, apostrophes and hyphens
const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Valid 10-digit Indian mobile number
const mobileRegex = /^[6-9]\d{9}$/;

// Password must contain uppercase, lowercase,
// number and special character
const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/;

// ==========================================
// HELPER FUNCTION: DISPLAY ERROR
// ==========================================

function showError(errorId, message) {
    document.getElementById(errorId).textContent = message;
}

// ==========================================
// HELPER FUNCTION: CLEAR ERRORS
// ==========================================

function clearErrors() {
    document.querySelectorAll(".error").forEach(function (error) {
        error.textContent = "";
    });

    successMessage.textContent = "";
}

// ==========================================
// HELPER FUNCTION: CLEAR INDIVIDUAL ERROR
// ==========================================

function clearError(errorId) {
    document.getElementById(errorId).textContent = "";
    successMessage.textContent = "";
}

// ==========================================
// SHOW/HIDE PASSWORD BUTTONS
// ==========================================

function addPasswordToggle(input) {
    // Create a wrapper for the password field
    const wrapper = document.createElement("div");

    wrapper.style.position = "relative";
    wrapper.style.width = "100%";

    // Insert wrapper around the input
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    // Make space for the button
    input.style.paddingRight = "85px";

    // Create Show/Hide button
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = "Show";

    button.style.position = "absolute";
    button.style.right = "8px";
    button.style.top = "50%";
    button.style.transform = "translateY(-50%)";
    button.style.width = "auto";
    button.style.padding = "5px 8px";
    button.style.background = "transparent";
    button.style.color = "#087f8c";
    button.style.border = "none";
    button.style.cursor = "pointer";
    button.style.fontSize = "13px";

    button.setAttribute("aria-label", "Show password");

    wrapper.appendChild(button);

    // Toggle password visibility
    button.addEventListener("click", function () {
        if (input.type === "password") {
            input.type = "text";
            button.textContent = "Hide";
            button.setAttribute("aria-label", "Hide password");
        } else {
            input.type = "password";
            button.textContent = "Show";
            button.setAttribute("aria-label", "Show password");
        }
    });
}

// Add buttons to both password fields
addPasswordToggle(password);
addPasswordToggle(confirmPassword);

// ==========================================
// PASSWORD STRENGTH INDICATOR
// ==========================================

// Create a strength bar
const strengthBar = document.createElement("div");

strengthBar.style.display = "flex";
strengthBar.style.gap = "5px";
strengthBar.style.marginTop = "8px";

const strengthSegments = [];

for (let i = 0; i < 5; i++) {
    const segment = document.createElement("div");

    segment.style.height = "5px";
    segment.style.flex = "1";
    segment.style.backgroundColor = "#dddddd";
    segment.style.borderRadius = "5px";

    strengthBar.appendChild(segment);
    strengthSegments.push(segment);
}

// Insert the strength bar after the existing strength message
passwordStrength.insertAdjacentElement("afterend", strengthBar);

// Check password strength whenever the user types
password.addEventListener("input", function () {
    const value = password.value;

    let strength = 0;

    // Reset the indicator
    if (value.length === 0) {
        passwordStrength.textContent = "";

        strengthSegments.forEach(function (segment) {
            segment.style.backgroundColor = "#dddddd";
        });

        return;
    }

    // Check password conditions
    if (value.length >= 8) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/\d/.test(value)) strength++;
    if (/[@$!%*?&]/.test(value)) strength++;

    // Display strength
    let strengthText = "";
    let strengthColor = "";

    if (strength <= 2) {
        strengthText = "Password Strength: Weak";
        strengthColor = "#dc3545";
    } else if (strength <= 4) {
        strengthText = "Password Strength: Medium";
        strengthColor = "#e69500";
    } else {
        strengthText = "Password Strength: Strong";
        strengthColor = "#198754";
    }

    passwordStrength.textContent = strengthText;
    passwordStrength.style.color = strengthColor;
    passwordStrength.style.fontWeight = "bold";

    // Update strength bar
    strengthSegments.forEach(function (segment, index) {
        if (index < strength) {
            segment.style.backgroundColor = strengthColor;
        } else {
            segment.style.backgroundColor = "#dddddd";
        }
    });

    // Clear password errors while typing
    clearError("passwordError");

    // Recheck confirmation if it already has a value
    if (confirmPassword.value !== "") {
        if (password.value !== confirmPassword.value) {
            showError(
                "confirmPasswordError",
                "Passwords do not match."
            );
        } else {
            clearError("confirmPasswordError");
        }
    }
});

// ==========================================
// CLEAR ERRORS WHEN USERS CORRECT INPUT
// ==========================================

fullName.addEventListener("input", function () {
    clearError("nameError");
});

email.addEventListener("input", function () {
    clearError("emailError");
});

mobile.addEventListener("input", function () {
    clearError("mobileError");
});

dob.addEventListener("change", function () {
    clearError("dobError");
});

bloodGroup.addEventListener("change", function () {
    clearError("bloodError");
});

address.addEventListener("input", function () {
    clearError("addressError");
});

confirmPassword.addEventListener("input", function () {
    clearError("confirmPasswordError");
});

documentFile.addEventListener("change", function () {
    clearError("fileError");
});

terms.addEventListener("change", function () {
    clearError("termsError");
});

document.querySelectorAll('input[name="gender"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
        clearError("genderError");
    });
});

// ==========================================
// FORM SUBMISSION AND VALIDATION
// ==========================================

form.addEventListener("submit", function (event) {
    // Prevent the page from refreshing
    event.preventDefault();

    // Clear previous errors
    clearErrors();

    let isValid = true;
    let firstInvalidField = null;

    // Trim unnecessary spaces
    fullName.value = fullName.value.trim();
    email.value = email.value.trim();
    mobile.value = mobile.value.trim();
    address.value = address.value.trim();

    // Helper function to record the first invalid field
    function markInvalid(field, errorId, message) {
        showError(errorId, message);

        isValid = false;

        if (firstInvalidField === null) {
            firstInvalidField = field;
        }
    }

    // ------------------------------------------
    // 1. FULL NAME VALIDATION
    // ------------------------------------------

    if (fullName.value === "") {
        markInvalid(
            fullName,
            "nameError",
            "Full name is required."
        );
    } else if (!nameRegex.test(fullName.value)) {
        markInvalid(
            fullName,
            "nameError",
            "Enter a valid name using letters, spaces, apostrophes or hyphens."
        );
    }

    // ------------------------------------------
    // 2. EMAIL VALIDATION
    // ------------------------------------------

    if (email.value === "") {
        markInvalid(
            email,
            "emailError",
            "Email address is required."
        );
    } else if (!emailRegex.test(email.value)) {
        markInvalid(
            email,
            "emailError",
            "Please enter a valid email address."
        );
    }

    // ------------------------------------------
    // 3. MOBILE NUMBER VALIDATION
    // ------------------------------------------

    if (mobile.value === "") {
        markInvalid(
            mobile,
            "mobileError",
            "Mobile number is required."
        );
    } else if (!mobileRegex.test(mobile.value)) {
        markInvalid(
            mobile,
            "mobileError",
            "Enter a valid 10-digit Indian mobile number."
        );
    }

    // ------------------------------------------
    // 4. DATE OF BIRTH VALIDATION
    // ------------------------------------------

    if (dob.value === "") {
        markInvalid(
            dob,
            "dobError",
            "Date of birth is required."
        );
    } else {
        // Compare date strings in YYYY-MM-DD format
        // to avoid timezone-related date differences.
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        const todayString = `${year}-${month}-${day}`;

        if (dob.value > todayString) {
            markInvalid(
                dob,
                "dobError",
                "Date of birth cannot be in the future."
            );
        }
    }

    // ------------------------------------------
    // 5. GENDER VALIDATION
    // ------------------------------------------

    const selectedGender = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!selectedGender) {
        markInvalid(
            document.querySelector('input[name="gender"]'),
            "genderError",
            "Please select your gender."
        );
    }

    // ------------------------------------------
    // 6. BLOOD GROUP VALIDATION
    // ------------------------------------------

    if (bloodGroup.value === "") {
        markInvalid(
            bloodGroup,
            "bloodError",
            "Please select your blood group."
        );
    }

    // ------------------------------------------
    // 7. ADDRESS VALIDATION
    // ------------------------------------------

    if (address.value === "") {
        markInvalid(
            address,
            "addressError",
            "Address is required."
        );
    } else if (address.value.length < 10) {
        markInvalid(
            address,
            "addressError",
            "Address must contain at least 10 characters."
        );
    }

    // ------------------------------------------
    // 8. PASSWORD VALIDATION
    // ------------------------------------------

    if (password.value === "") {
        markInvalid(
            password,
            "passwordError",
            "Password is required."
        );
    } else if (!passwordRegex.test(password.value)) {
        markInvalid(
            password,
            "passwordError",
            "Password must contain 8-30 characters, including uppercase, lowercase, number and one special character (@$!%*?&)."
        );
    }

    // ------------------------------------------
    // 9. CONFIRM PASSWORD VALIDATION
    // ------------------------------------------

    if (confirmPassword.value === "") {
        markInvalid(
            confirmPassword,
            "confirmPasswordError",
            "Please confirm your password."
        );
    } else if (password.value !== confirmPassword.value) {
        markInvalid(
            confirmPassword,
            "confirmPasswordError",
            "Passwords do not match."
        );
    }

    // ------------------------------------------
    // 10. ID PROOF FILE VALIDATION
    // ------------------------------------------

    if (documentFile.files.length > 0) {
        const selectedFile = documentFile.files[0];

        const allowedExtensions = [
            "jpg",
            "jpeg",
            "png",
            "pdf"
        ];

        const allowedMimeTypes = [
            "image/jpeg",
            "image/png",
            "application/pdf"
        ];

        const fileName = selectedFile.name.toLowerCase();
        const extension = fileName.split(".").pop();

        const validExtension = allowedExtensions.includes(extension);

        // Some browsers may provide an empty MIME type.
        // The extension is checked separately as well.
        const validMimeType =
            selectedFile.type === "" ||
            allowedMimeTypes.includes(selectedFile.type);

        if (!validExtension || !validMimeType) {
            markInvalid(
                documentFile,
                "fileError",
                "Only JPG, JPEG, PNG and PDF files are allowed."
            );
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            markInvalid(
                documentFile,
                "fileError",
                "File size must not exceed 5 MB."
            );
        }

        if (selectedFile.size === 0) {
            markInvalid(
                documentFile,
                "fileError",
                "The selected file is empty. Please choose another file."
            );
        }
    }

    // ------------------------------------------
    // 11. TERMS AND CONDITIONS VALIDATION
    // ------------------------------------------

    if (!terms.checked) {
        markInvalid(
            terms,
            "termsError",
            "Please confirm that the information provided is correct."
        );
    }

    // ------------------------------------------
    // 12. FINAL RESULT
    // ------------------------------------------

    if (isValid) {
        successMessage.textContent =
            "Patient registration completed successfully!";

        successMessage.style.color = "#198754";
        successMessage.style.backgroundColor = "#d1e7dd";
        successMessage.style.padding = "12px";
        successMessage.style.borderRadius = "8px";
        successMessage.style.marginTop = "15px";

        successMessage.setAttribute("role", "status");
        successMessage.setAttribute("aria-live", "polite");

        // Bring the success message into view
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // NOTE:
        // This only validates the form in the browser.
        // It does not save patient data to a database.
    } else {
        // Focus the first invalid field
        if (firstInvalidField) {
            firstInvalidField.focus();
        }
    }
});