// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoYemqfbRDjq85paZ7qLyTgO4CdYBJCcg",
  authDomain: "contact-6bcb6.firebaseapp.com",
  projectId: "contact-6bcb6",
  storageBucket: "contact-6bcb6.firebasestorage.app",
  messagingSenderId: "161651927437",
  appId: "1:161651927437:web:17ab7a4757e276727835c4"
};




// ✅ Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
var database = firebase.database();

// ✅ Form Handling
var form = document.getElementById("contactForm");
var successToast = document.getElementById("successToast");
var errorToast = document.getElementById("errorToast");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    var toast = new bootstrap.Toast(errorToast);
    toast.show();
    return;
  }

  // ✅ Push data to Firebase Realtime Database
  var contactRef = database.ref("contacts").push();
  contactRef
    .set({
      name: name,
      email: email,
      message: message,
      timestamp: new Date().toISOString(),
    })
    .then(function () {
      var toast = new bootstrap.Toast(successToast);
      toast.show();
      form.reset();
    })
    .catch(function (error) {
      console.error("Error:", error);
      var toast = new bootstrap.Toast(errorToast);
      toast.show();
    });
});

