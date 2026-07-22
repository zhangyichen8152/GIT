const deployButton = document.querySelector("#deploy-button");
const successMessage = document.querySelector("#success-message");

deployButton.addEventListener("click", () => {
  successMessage.hidden = false;
  deployButton.textContent = "Deployment checked";
});
