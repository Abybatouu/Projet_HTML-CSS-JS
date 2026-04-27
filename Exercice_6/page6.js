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

// ============ FONCTION PRINCIPALE ============
function afficherUtilisateurs() {
    reinitialiserTableaux();

    utilisateurs.forEach(function (user, index) {
        if (user.archive === false) {
            tab.appendChild(creerLigneUtilisateur(user, index));
        }
        if (user.archive === true) {
            tabArchive.appendChild(creerLigneArchive(user, index));
        }
    });
}

// ============ REINITIALISER LES TABLEAUX ============
function reinitialiserTableaux() {
    tab.innerHTML = `
        <tr>
            <th>Prénom</th>
            <th>Nom</th>
            <th>Actions</th>
            <th>Tâche</th>
            <th>État</th>
            <th>Actions tâche</th>
        </tr>
    `;

    tabArchive.innerHTML = `
        <tr>
            <th>Prénom</th>
            <th>Nom</th>
            <th>Action</th>
        </tr>
    `;
}

// ============ CREER UNE LIGNE UTILISATEUR ACTIF ============
function creerLigneUtilisateur(user, index) {
    const { nomTaches, etatTaches, actionsTaches } = getTachesUtilisateur(index);

    const tr = document.createElement("tr");

    tr.innerHTML =
        "<td>" + user.prenom + "</td>" +
        "<td>" + user.nom + "</td>" +
        "<td>" +
            "<input type='button' value='Modifier' class='modifier'> " +
            "<input type='button' value='Supprimer' class='supprimer'> " +
            "<input type='button' value='Archiver' class='archiver'>" +
        "</td>" +
        "<td>" + nomTaches + "</td>" +
        "<td>" + etatTaches + "</td>" +
        "<td>" + actionsTaches + "</td>";

    tr.querySelector(".modifier").addEventListener("click", () => Modifier(index));
    tr.querySelector(".supprimer").addEventListener("click", () => Supprimer(index));
    tr.querySelector(".archiver").addEventListener("click", () => Archiver(index));

    return tr;
}

// ============ CREER UNE LIGNE UTILISATEUR ARCHIVE ============
function creerLigneArchive(user, index) {
    const trArchive = document.createElement("tr");

    trArchive.innerHTML =
        "<td>" + user.prenom + "</td>" +
        "<td>" + user.nom + "</td>" +
        "<td><input type='button' value='Désarchiver' class='desarchiver'></td>";

    trArchive.querySelector(".desarchiver").addEventListener("click", () => Desarchiver(index));

    return trArchive;
}

// ============ RECUPERER LES TACHES D'UN UTILISATEUR ============
function getTachesUtilisateur(index) {
    let nomTaches = "";
    let etatTaches = "";
    let actionsTaches = "";

    taches.forEach(function (tache, i) {
        if (tache.utilisateur == index) {
            nomTaches    += tache.nom + "<br>";
            etatTaches   += (tache.termine ? "✔ Terminée" : "⏳ En cours") + "<br>";
            actionsTaches +=
                "<input type='button' value='Terminé' onclick='Terminer(" + i + ")'> " +
                "<input type='button' value='Supprimer' onclick='SupprimerTache(" + i + ")'><br>";
        }
    });

    if (nomTaches === "") {
        nomTaches     = "Aucune tâche";
        etatTaches    = "-";
        actionsTaches = "-";
    }

    return { nomTaches, etatTaches, actionsTaches };
}

//========================AUTRES FONCTIONS========================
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