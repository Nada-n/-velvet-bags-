// contact
document.addEventListener("DOMContentLoaded", function () {

  let form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let msg = document.getElementById("contact-msg");

      msg.innerText = "Message sent successfully";
      msg.style.color = "green";

      form.reset();
    });
  }
});

// Login 
document.addEventListener("DOMContentLoaded", function () {

  let form = document.getElementById("login-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let email = document.getElementById("email").value.trim();
      let password = document.getElementById("password").value.trim();

      let msg = document.getElementById("login-msg");

      let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailPattern.test(email) && password.length >= 4) {
        msg.innerText = "Login Successful";
        msg.style.color = "green";

        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);

      } else {
        msg.innerText = "Invalid Email or Password";
        msg.style.color = "red";
      }
    });
  }

});

// Checkout
document.addEventListener("DOMContentLoaded", function () {
  let form = document.getElementById("checkout-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value;
      let phone = document.getElementById("phone").value;
      let address = document.getElementById("address").value;

      if (name === "" || phone === "" || address === "") {
        alert("Please fill all fields");
        return;
      }

      localStorage.removeItem("cart");

      document.getElementById("message").innerText =
        "Your order has been placed successfully";

      form.reset();
    });
  }
});


