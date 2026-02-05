function signin() {
  let email = document.getElementById("signin-email").value.trim();
  let password = document.getElementById("signin-password").value.trim();
  let message = document.getElementById("message");

  let user = users.find(u => u.email === email && u.password === password);
  if(user) {
    message.innerHTML = "✅ Welcome " + user.username + "! Redirecting...";
    message.className = "success";

    // save user session
    localStorage.setItem("currentUser", JSON.stringify(user));

    setTimeout(() => {
      window.location.href = "blog.html"; // go to blogging page
    }, 1500);
  } else {
    message.innerHTML = "❌ Invalid email or password!";
    message.className = "error";
  }
}
