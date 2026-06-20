import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBprcAHdDSJQkGDCmc7ymn3dqt8qz0RaE0",
  authDomain: "brunati-bb217.firebaseapp.com",
  projectId: "brunati-bb217",
  storageBucket: "brunati-bb217.firebasestorage.app",
  messagingSenderId: "408865352231",
  appId: "1:408865352231:web:5042a33b65c601bc8d3c02",
  measurementId: "G-45RHWDB2X0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.fbAuth = auth;

window.recaptchaVerifier = new RecaptchaVerifier(
  auth,
  "recaptcha-host",
  {
    size: "invisible"
  }
);

window.fbSendOTP = async function(phoneNumber) {
  try {
    const confirmationResult =
      await signInWithPhoneNumber(
        auth,
        phoneNumber,
        window.recaptchaVerifier
      );

    window.confirmationResult = confirmationResult;

    return {
      success: true
    };

  } catch (error) {

    console.error(error);

    return {
      success: false,
      error: error.message
    };
  }
};

window.fbVerifyOTP = async function(code) {
  try {

    const result =
      await window.confirmationResult.confirm(code);

    return {
      success: true,
      user: result.user
    };

  } catch (error) {

    console.error(error);

    return {
      success: false,
      error: error.message
    };
  }
};