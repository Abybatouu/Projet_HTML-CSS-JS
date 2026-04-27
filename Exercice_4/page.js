 //fonction appelée au clique
function ajouterElement() {
    const input = document.getElementById('input');
    const texte = input.value;
// creation d'un nouvel élément li
    const li = document.createElement('li');
    li.textContent = texte;
    const liste = document.getElementById('maListe');
// On ajoute le <li> à la fin de la liste <ul>
    liste.appendChild(li);
    input.value = '';
    document.getElementsByClassName(theme).style.backgroundColor="black";
    ocument.getElementsByClassName(theme).style.color="white"
}