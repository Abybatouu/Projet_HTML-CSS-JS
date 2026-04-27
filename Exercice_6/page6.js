const form = document.getElementById("form");
const tab = document.getElementById("tab");
const formTache = document.getElementById("formTache");
const selectUtilisateur = document.getElementById("utilisateurTache");
const tabArchive = document.getElementById("tabArchive");

//Tableau des utilisateurs
let utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];

//Tableau des tâches
let taches = JSON.parse(localStorage.getItem("taches")) || [];

//Chargement initial
afficherUtilisateurs();
remplirSelect();

//========================AJOUT UTILISATEUR========================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const data = new FormData(form);
    const prenom = data.get("prenom");
    const nom = data.get("nom");

    if (prenom === "" || nom === "") {
        alert("Veuillez remplir tous les champs");
        return;
    }

    utilisateurs.push({
        prenom: prenom,
        nom: nom,
        archive: false
    });

    sauvegarder();
    afficherUtilisateurs();
    remplirSelect();
    form.reset();
});

//========================AJOUT TACHE========================
formTache.addEventListener("submit", function (e) {
    e.preventDefault();

    const nomTache = document.getElementById("tache").value;
    const utilisateurIndex = selectUtilisateur.value;

    if (nomTache === "" || utilisateurIndex === "") {
        alert("Veuillez remplir tous les champs");
        return;
    }

    taches.push({
        nom: nomTache,
        utilisateur: utilisateurIndex,
        termine: false
    });

    sauvegarderTaches();
    afficherUtilisateurs();
    formTache.reset();
});

function afficherUtilisateurs() {
    
    tab.innerHTML = `
        <tr>
            <th>Prenom</th>
            <th>Nom</th>
            <th>Actions</th>
            <th>Taches</th>
        </tr>
    `;

    tabArchive.innerHTML = `
        <tr>
            <th>Prenom</th>
            <th>Nom</th>
            <th>Action</th>
        </tr>
    `;

    utilisateurs.forEach(function (user, index) {
        if (user.archive === false) {

            let listeTaches = "";

            taches.forEach(function (tache, i) {
                if (tache.utilisateur == index) {

                    let texte = tache.nom;

                    if (tache.termine === true) {
                        texte += " (Terminée)";
                    }

                    listeTaches +=
                        texte +
                        " <input type='button' value='Terminé' onclick='Terminer(" + i + ")'>" +
                        " <input type='button' value='Supprimer' onclick='SupprimerTache(" + i + ")'><br>";
                }
            });

            if (listeTaches === "") {
                listeTaches = "Aucune tâche";
            }

            const tr = document.createElement("tr");

            tr.innerHTML =
                "<td>" + user.prenom + "</td>" +
                "<td>" + user.nom + "</td>" +
                "<td>" +
                "<input type='button' value='Modifier' class='modifier'> " +
                "<input type='button' value='Supprimer' class='supprimer'> " +
                "<input type='button' value='Archiver' class='archiver'>" +
                "</td>" +
                "<td>" + listeTaches + "</td>";

            tr.querySelector(".modifier").addEventListener("click", function () {
                Modifier(index);
            });

            tr.querySelector(".supprimer").addEventListener("click", function () {
                Supprimer(index);
            });

            tr.querySelector(".archiver").addEventListener("click", function () {
                Archiver(index);
            });

            tab.appendChild(tr);
        }

        /*
        Utilisateurs archivés
        */
        if (user.archive === true) {
            const trArchive = document.createElement("tr");

            trArchive.innerHTML =
                "<td>" + user.prenom + "</td>" +
                "<td>" + user.nom + "</td>" +
                "<td><input type='button' value='Désarchiver' class='desarchiver'></td>";

            trArchive.querySelector(".desarchiver").addEventListener("click", function () {
                Desarchiver(index);
            });

            tabArchive.appendChild(trArchive);
        }
    });
}

//========================FONCTIONS UTILISATEURS========================
function Modifier(index) {
    document.getElementById("prenom").value = utilisateurs[index].prenom;
    document.getElementById("nom").value = utilisateurs[index].nom;

    utilisateurs.splice(index, 1);

    sauvegarder();
    afficherUtilisateurs();
    remplirSelect();
}

function Supprimer(index) {
    utilisateurs.splice(index, 1);

    sauvegarder();
    afficherUtilisateurs();
    remplirSelect();
}

function Archiver(index) {
    utilisateurs[index].archive = true;

    sauvegarder();
    afficherUtilisateurs();
    remplirSelect();
}

function Desarchiver(index) {
    utilisateurs[index].archive = false;

    sauvegarder();
    afficherUtilisateurs();
    remplirSelect();
}

function Terminer(index) {
    taches[index].termine = true;

    sauvegarderTaches();
    afficherUtilisateurs();
}

function SupprimerTache(index) {
    taches.splice(index, 1);

    sauvegarderTaches();
    afficherUtilisateurs();
}

function remplirSelect() {
    selectUtilisateur.innerHTML =
        "<option value=''>Choisir un utilisateur</option>";

    utilisateurs.forEach(function (user, index) {
        if (user.archive === false) {
            const option = document.createElement("option");

            option.value = index;
            option.textContent = user.prenom + " " + user.nom;

            selectUtilisateur.appendChild(option);
        }
    });
}

//========================LOCAL STORAGE========================
function sauvegarder() {
    localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));
}

function sauvegarderTaches() {
    localStorage.setItem("taches", JSON.stringify(taches));
}