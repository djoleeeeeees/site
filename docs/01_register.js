document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const firstname = document.getElementById("firstname").value.trim();
  const lastname = document.getElementById("lastname").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    .value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const errorMsg = document.getElementById("registerError");

  if (
    !firstname ||
    !lastname ||
    !username ||
    !email ||
    !password ||
    !confirmPassword ||
    !birthdate ||
    !gender
  ) {
    errorMsg.textContent = "Морате попунити сва поља!";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Унесите исправан емаил!";
    return;
  }

  if (password.length < 6) {
    errorMsg.textContent = "Лозинка мора имати најмање 6 карактера!";
    return;
  }

  if (password !== confirmPassword) {
    errorMsg.textContent = "Лозинке се не поклапају!";
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  if (birthdate > today) {
    errorMsg.textContent = "Датум рођења не може бити у будућности!";
    return;
  }

  errorMsg.textContent = "";
  const modal = document.getElementById("successModal");
  modal.style.display = "flex";

  document.getElementById("closeModal").addEventListener("click", () => {
    window.location.href = "02_stranica.html";
    box.classList.add("fade-slide-out");
    setTimeout(() => {
      window.location.href = "02_stranica.html";
    }, 500);
  });
});
