let btnAjouter = document.getElementById('btn-add');
let inputMontant = document.getElementById('montant');
let inputCategorie = document.getElementById('categorie');
let inputIntitule = document.getElementById('intitule');

function clcikHandler() {
    console.log("click");

}

btnAjouter.addEventListener('click', () => {
    console.log(inputMontant.value, inputCategorie.value, inputIntitule.value);
});