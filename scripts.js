function makeURLRequestFromID(idMovie){
    const url = "http://localhost:8000/api/v1/titles/${idMovie}";
    return url
}

async function makeMovieMiniature(json){
    const imageMiniature = document.createElement("img");
    imageMiniature.src = json.image_url;
    const titleMiniature = document.createElement("p");
    titleMiniature.innerText = json.title;
    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.value = "Details";
    detailsButton.addEventListener("click", function(){makeModalContent(json)});
    const bestMovieContainer = document.querySelector("#Best_movie");
    console.log(bestMovieContainer);
    bestMovieContainer.appendChild(imageMiniature);
    bestMovieContainer.appendChild(titleMiniature);
    bestMovieContainer.appendChild(detailsButton);
}
async function makeModalContent(json){
    const modal = document.querySelector("#movieDetails");
    const modalBody = document.querySelector(".modal-body");

    const long_description = json.long_description;
    const year = json.date_published.split("-")[0];
    const genres = json.genres.join();
    const countries = json.countries.join();
   
    closeModalButton.addEventListener("click", closeModal);

    let content = `
    <h2>${json.title}</h2>
    <img src=${json.image_url}>
    <h3>
    ${year} - ${genres}
    ${json.duration} minutes (${countries})
    IMDB score: ${json.imdb_score}/10
    Recettes au box-office: $ ${json.usa_gross_income}
    </h3>
    <p> <b>Réalisé par:</b> </p>
    <p> ${json.directors}</p>
    <p> ${long_description}</p>
    <p> Avec : </br>${json.actors}</p>
    `;

    modalBody.innerHTML = content;
    modal.style.display = "block";
}
function closeModal(){
    modal.style.display = "none"
}
function makeURLRequestFromSelection(selection){
    const url = "http://localhost:8000/api/v1/titles/?genre=" + selection + "&page_size=6&sort_by=-imdb_score";
    return url;
}
async function getData() {
    const url = "http://localhost:8000/api/v1/titles/1508669";
    const promise = fetch(url).then (res => {
        return res.json();
    }).then (data => {
        return data;
    });     
    const result = promise.resolve;
    return result;
}
    
  

function getJson(){
    const url = "http://localhost:8000/api/v1/titles/1508669";
    return fetch(url).then (res => {
        return res.json();
    }).then (data => {
        return data;
    });     
}
    
async function getEveryGenres() {
    const url = "http://localhost:8000/api/v1/genres/?page_size=25";
    try {
        const reponse = await fetch(url);
        if (!reponse.ok){
        throw new Error('Statut de réponse : ${reponse.status}')
        }

        const resultat = await reponse.json();
                console.log(resultat);
        const genresname = resultat.results.map(genre => genre.name);
                console.log(genresname);
    } catch (erreur) {
    console.error(erreur.message);
    }       
    }

function makeMiniature(idMovie){
    const url = "http://localhost:8000/api/v1/titles/"+idMovie;
    console.log(url);
}

async function waitMovieData() {
    let data = await getJson();
    console.log(data);
    makeMovieMiniature(data);
}


// Lister les balises des différentes catégories
const categories = document.getElementsByTagName('h2');
let categoriesText = [];
for (i = 0; i < categories.length; i++) {
    categoriesText.push(categories[i].id);
}
console.log(categoriesText);
/*function makeRequestFromCategory(categoriesText){


switch(categoriesText){
    case "Best_movie":
        let urlrequest = "";
    case "Better_rated_movies":
        break;
    case "Action":
        let urlrequest = "";
    case "Thriller":
        let urlrequest = "";
    case "Other":
        let urlrequest = "";
    }
}
*/
const jsonfile = waitMovieData();
console.log(jsonfile)
makeMovieMiniature(jsonfile);


//Parcourir les balises h2, 
//pour chaque balise h2 construire l'url de requete (sauf meilleurs films qui utilise la meme requete que meilleur film)
// utiliser le json reçu pour créer les miniatures de film
// la miniature du meilleur film doit avoir une classe particulière pour que son css soit différent
// pour les h2 "Autres" afficher une catégorie par défaut et envoyer une nouvelle requete au submit d'une nouvelle catégorie
// sur event click sur un bouton détail : requete sur l'id du film choisi et ouverture de la fenetre modale