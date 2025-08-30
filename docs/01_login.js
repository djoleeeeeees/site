document.getElementById("loginBtn").addEventListener("click", () => {
  const inputs = document.querySelectorAll("#loginBox input");
  let empty = false;

  inputs.forEach((input) => {
    if (input.value.trim() === "") empty = true;
  });

  const error = document.getElementById("loginError");
  if (empty) {
    error.textContent = "Морате попунити сва поља!";
    return;
  } else {
    error.textContent = "";
  }

  const box = document.getElementById("loginBox");
  box.classList.add("fade-out");

  box.classList.add("fade-slide-out");
  setTimeout(() => {
    window.location.href = "02_stranica.html";
  }, 500);
});
