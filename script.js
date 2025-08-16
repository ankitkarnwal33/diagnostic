// script.js

import { sendOtp } from "./src/helper.js";

document.addEventListener("DOMContentLoaded", function () {
  // --- DOM Element References ---
  const contactForm = document.getElementById("contactFormTwo");
  const nameInput = document.getElementById("yourNameTwo");
  const emailInput = document.getElementById("emailTwo");

  const phoneNumberElement = document.getElementById("phoneNumberTwo");

  const sendOtpBtn = document.getElementById("sendOtpBtn");
  const otpVerificationField = document.getElementById("otpVerificationField");
  const otpInput = document.getElementById("otp");
  const verifyOtpBtn = document.getElementById("verifyOtpBtn");

  const cityInput = document.getElementById("cityTwo");
  const serviceSelect = document.getElementById("serviceSelectTwo");
  const messageTextarea = document.getElementById("messageTwo");
  const submitBtn = document.getElementById("submitButtonTwo");

  let otpSent = false; // Flag to track if OTP has been successfully sent
  let otpVerified = false; // Flag to track if OTP has been successfully verified

  // const personalizedStatus = document.getElementById("personalizedStatus");
  // // --- Sub-service Data Mapping ---
  // const subcategories = {
  //   "Sports Nutrition": ["Professional athlete", "Recreational athletes"],
  //   "Family nutrition": ["Men", "Women", "Children", "Infants"],
  //   "Genetic and nutrition": [
  //     "Nutrition Gene Test",
  //     "Fitness Gene Test",
  //     "Skin",
  //     "Allergy",
  //     "Bone Health & Disorders",
  //     "Cardiology",
  //     "Circadian Rhythm",
  //     "Dental",
  //     "Gastrointestinal",
  //     "Haematological Disorders",
  //     "Hormonal Genomics",
  //     "Immunology",
  //   ],
  //   "Paediatric nutrition": [
  //     "Fertility",
  //     "Pregnancy",
  //     "Lactating and Child Care",
  //     "Infants",
  //   ],
  //   "Medical nutrition therapy": [
  //     "Cardiac/Heart",
  //     "Cancer",
  //     "Diabetes",
  //     "Kidney",
  //     "Liver",
  //     "Autoimmune",
  //     "Gut",
  //     "Allergies/Intolerance",
  //     "Skin",
  //     "Mental Nutrition",
  //     "Nutrition for Special Kids",
  //   ],
  //   "Weight management": ["Weight Loss", "Weight Gain"],
  //   "QUA international": ["Qua International"],
  // };

  // --- Submit Button State Management ---
  if (submitBtn) submitBtn.disabled = true; // Initially disable the submit button

  // Helper function to show alerts consistently (kept for other validations)
  function showAlert(message, type = "info") {
    alert(message);
  }

  // Function to check all conditions and enable/disable the submit button
  function checkFormValidityAndEnableSubmit() {
    const isNameFilled = nameInput ? nameInput.value.trim().length > 0 : false;
    const isEmailFilled = emailInput
      ? emailInput.value.trim().length > 0
      : false;

    const isPhoneNumberFilled = phoneNumberElement
      ? phoneNumberElement.value.trim().length > 0
      : false;

    const isCityFilled = cityInput ? cityInput.value.trim().length > 0 : true; // Optional field
    const isServiceSelected = serviceSelect
      ? serviceSelect.value !== ""
      : false;

    const isEmailFormatValid = emailInput
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())
      : false;
    const isPhoneNumberFormatValid = phoneNumberElement
      ? /^\d+$/.test(phoneNumberElement.value.trim())
      : false;

    if (
      isNameFilled &&
      isEmailFilled &&
      isPhoneNumberFilled &&
      isCityFilled &&
      isServiceSelected &&
      isEmailFormatValid &&
      isPhoneNumberFormatValid
    ) {
      if (submitBtn) submitBtn.disabled = false;
    } else {
      if (submitBtn) submitBtn.disabled = true;
    }
  }

  // --- Event Listeners for Validation Checks ---
  if (nameInput)
    nameInput.addEventListener("input", checkFormValidityAndEnableSubmit);
  if (emailInput)
    emailInput.addEventListener("input", checkFormValidityAndEnableSubmit);
  if (phoneNumberElement)
    phoneNumberElement.addEventListener(
      "input",
      checkFormValidityAndEnableSubmit
    );
  if (cityInput)
    cityInput.addEventListener("input", checkFormValidityAndEnableSubmit);
  if (messageTextarea)
    messageTextarea.addEventListener("input", checkFormValidityAndEnableSubmit);
  if (serviceSelect)
    serviceSelect.addEventListener("change", checkFormValidityAndEnableSubmit);

  // // --- Dynamic Sub-service Population ---
  // if (serviceSelect) {
  //   console.log(
  //     "Service and sub-service elements found, adding event listener"
  //   );

  //   serviceSelect.addEventListener("change", function () {
  //     console.log("Service changed to:", this.value);
  //     const selectedService = this.value;

  //     if (subcategories[selectedService]) {
  //       console.log(
  //         "Found subcategories for:",
  //         selectedService,
  //         subcategories[selectedService]
  //       );
  //       subcategories[selectedService].forEach((sub) => {
  //         const option = document.createElement("option");
  //         option.value = sub;
  //         option.textContent = sub;
  //         subServiceSelect.appendChild(option);
  //         console.log("Added option:", sub);
  //       });
  //     } else {
  //       console.log("No subcategories found for:", selectedService);
  //     }
  //     checkFormValidityAndEnableSubmit(); // Check form validity after service selection
  //   });
  // } else {
  //   console.error("Service or sub-service select elements not found!");
  //   console.log("serviceSelect:", serviceSelect);
  //   console.log("subServiceSelect:", subServiceSelect);
  // }

  sendOtpBtn.addEventListener("click", async function () {
    const mobileNumber = phoneNumberElement.value.trim();

    const userName = nameInput.value.trim();

    if (!userName) {
      showAlert("Please enter your name first.", "warning");
      nameInput.focus();
      return;
    }

    if (mobileNumber.length === 10 && /^\d{10}$/.test(mobileNumber)) {
      sendOtpBtn.textContent = "Sending...";
      sendOtpBtn.disabled = true;
      phoneNumberElement.disabled = true;

      try {
        // sendOtp from helper.js directly handles the SMS API call and localStorage storage
        // The function in helper.js already has an alert.
        await sendOtp(mobileNumber, userName, sendOtpBtn); // Passing sendOtpBtn for text update
        // If OTP is 'sent' (based on helper.js complete callback logic)
        otpVerificationField.style.display = "block"; // Show OTP field
        otpSent = true;

        // Simple cooldown logic (e.g., 60 seconds)
        let countdown = 60;
        const timer = setInterval(() => {
          countdown--;
          if (countdown > 0) {
            sendOtpBtn.textContent = `Resend (${countdown}s)`;
          } else {
            clearInterval(timer);
            sendOtpBtn.textContent = "Resend OTP";
            sendOtpBtn.disabled = false;
            phoneNumberElement.disabled = false; // Re-enable if user wants to change number
          }
        }, 1000);
      } catch (error) {
        console.error("Error sending OTP:", error);
        showAlert("Failed to send OTP. Please try again.", "error");
        sendOtpBtn.textContent = "Send OTP";
        sendOtpBtn.disabled = false;
        phoneNumberElement.disabled = false;
      }
    } else {
      showAlert("Please enter a valid 10-digit mobile number.", "warning");
      phoneNumberElement.focus();
    }
  });

  // Verify OTP button click listener
  verifyOtpBtn.addEventListener("click", function () {
    const enteredOtp = otpInput.value.trim();
    const storedOtp = window.localStorage.getItem("OTP"); // Retrieve OTP from localStorage

    if (!otpSent) {
      showAlert("Please send an OTP first.", "warning");
      return;
    }

    if (enteredOtp.length === 4 && /^\d{4}$/.test(enteredOtp)) {
      if (enteredOtp === storedOtp) {
        otpInput.disabled = true;
        verifyOtpBtn.disabled = true;
        verifyOtpBtn.textContent = "Verified";
        phoneNumberElement.disabled = true;
        otpVerified = true;
        window.localStorage.removeItem("OTP");
      } else {
        showAlert("Incorrect OTP. Please try again.", "error");
        otpInput.value = ""; // Clear incorrect OTP
        otpInput.focus();
      }
    } else {
      showAlert("Please enter a valid 4-digit OTP.", "warning");
      otpInput.focus();
    }
  });

  // --- Handle Form Submission ---
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent the default form submission behavior

    if (submitBtn.disabled) {
      showAlert("Please fill all required fields.");
      return;
    }

    if (!otpVerified) {
      showAlert(
        "Please verify your number using whatsapp otp before submitting the form.",
        "warning"
      );
      phoneNumberElement.focus();
      return;
    }

    // Collect all form data
    const formData = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      mobile: phoneNumberElement.value.trim(),
      city: cityInput.value.trim(),
      service: serviceSelect.value,
      message: messageTextarea.value.trim(),
      ad_type: "Dianostic",
      source: "Google Ad words",
    };

    submitBtn.textContent = "Submitting...";
    submitBtn.disabled = true;
    console.log(formData);
    try {
      const response = await fetch("../webhook.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(formData).toString(),
      });

      const result = await response.json();

      if (result.success) {
        contactForm.reset();

        submitBtn.disabled = true;

        window.location.href = "thankyou.html"; // Redirect to the thank you page
      } else {
        showAlert(
          result.message || "Form submission failed. Please try again."
        );
        console.error("Submission error:", result.error); // Keep console.error for actual errors
        submitBtn.disabled = false;
        submitBtn.textContent = "SUBMIT";
      }
    } catch (error) {
      showAlert(
        "An error occurred during submission. Please check your network and try again."
      );
      console.error("Network or server error:", error); // Keep console.error for actual errors
      submitBtn.disabled = false;
      submitBtn.textContent = "SUBMIT";
    }
  });

  // Call checkFormValidityAndEnableSubmit on DOMContentLoaded to set initial button state
  checkFormValidityAndEnableSubmit();
});
