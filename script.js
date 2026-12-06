const email = document.getElementById("adresse").textContent;

document.getElementById("copier").addEventListener("click", async () => {
  const retour = document.getElementById("retour");
  try {
    await navigator.clipboard.writeText(email);
    retour.textContent = "Adresse copiée.";
  } catch (e) {
    retour.textContent = "Copie impossible : sélectionne l'adresse manuellement.";
  }
});
