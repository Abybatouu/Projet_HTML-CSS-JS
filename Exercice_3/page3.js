const form = document.getElementById("form");
    const aff = document.getElementById("recup");

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const data = new FormData(form);
        const nom = data.get("nom");
        const age = data.get("age");
        const sexe = data.get("sexe");
        const loisirs = data.getAll("loisir");
        const pays = data.get("pays");

        aff.textContent = 
            `Nom: ${nom} | Age: ${age} | Sexe: ${sexe} | Loisirs: ${loisirs.join(", ")} | Pays: ${pays}`;
        
        form.reset()
    });