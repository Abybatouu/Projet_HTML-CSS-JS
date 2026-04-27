const titre = document.getElementById("titre");
const bouton = document.getElementById("btn");

// evenement click
bouton.addEventListener("click", () => {
    titre.textContent = "Texte modifié par JavaScript !";
    titre.style.color = "red";//pour le changement du couleur
});
