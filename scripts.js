function makeURLRequestFromID(idMovie){
    const url = "http://localhost:8000/api/v1/titles/${idMovie}";
    return url
}

async function makeMovieMiniature(json,idContainer){

    const boxMiniature = document.createElement("div");
    boxMiniature.className = "box"

    const imageMiniature = document.createElement("img");
    imageMiniature.src = json.image_url;
    imageMiniature.className = "imageMiniature";
        // Handle successful load
    imageMiniature.onload = function() {
        console.log("Image loaded successfully!");
    };
    // Handle load errors
    imageMiniature.onerror = function() {
         console.error("Failed to load the image.");
         imageMiniature.src = "notFound.jpg";
    };

    const titleMiniature = document.createElement("p");
    titleMiniature.classList.add("movieTitle");
    titleMiniature.textContent = json.title;

    const detailsButton = document.createElement("button");
    detailsButton.classList.add("button");
    detailsButton.type = "button";
    detailsButton.textContent = "Details";
    detailsButton.addEventListener("click", function(){makeModalContent(json)});

    const selector = "#" + idContainer
    const selectedContainer = document.querySelector(selector);
    boxMiniature.appendChild(imageMiniature);
    boxMiniature.appendChild(titleMiniature);
    boxMiniature.appendChild(detailsButton);
    selectedContainer.appendChild(boxMiniature);
}
async function makeModalContent(json){
    const modal = document.querySelector("#movieDetails");
    const modalBody = document.querySelector(".modal-body");
    const modalHeader = document.querySelector(".modal-header")

    const long_description = json.long_description;
    const year = json.year;
    const genres = json.genres.join();
    let duration = json.duration;
    const img = new Image();
    img.src = json.image_url;
    console.log(img.src);
    // Handle load errors
    if (img.naturalWidth === 0) {
        console.error("Test : Failed to load the image.");
        img.src = "notFound.jpg";
        img.style.width = "50px";
    }

        
    
    modalBody.appendChild(img); // Add image to the modal
    
    

    // Set the image URL (this triggers the image request)
    
    //creer un span avec l'image puis l'ajouter ligne 66(image dans content)
   
    const closeModalButton = document.querySelector("#closeModal");
    closeModalButton.addEventListener("click", closeModal);
    //modalHeader.appendChild(closeModalButton);
    
    const movieTitle = document.createElement("h2")
    movieTitle.textContent = json.title

    // #TODO: remplacer null par NA
    if (json.duration === null){
        duration =" - " 
    }

    let content = `
    <h2>${json.title}</h2>
    <img src=${img.src} class="imgModal"> 
    <h3>
    ${year} - ${genres}
    ${duration} minutes
    IMDB score: ${json.imdb_score}/10
    Recettes au box-office: $ ${json.usa_gross_income}
    </h3>
    <p> <b>Réalisé par:</b> </p>
    <p> ${json.directors}</p>
    <p> ${long_description}</p>
    <p> Avec : </br>${json.actors}</p>
    `;

    modalBody.innerHTML = content;
    modal.style.display = "flex";

}
function closeModal(){
    modal = document.querySelector(".modal")
    modal.style.display = "none"
}

function getJson(url){

    return fetch(url).then (res => {
        return res.json();
    }).then (data => {
        return data;
    });     
}
    
async function getEveryGenres() {
    
    const url = "http://localhost:8000/api/v1/genres/?page_size=25";
    let genresname = [];
    try {
        const reponse = await fetch(url);
        if (!reponse.ok){
            throw new Error('Statut de réponse : ${reponse.status}')
        }

        const resultat = await reponse.json();
        genresname = resultat.results.map(genre => genre.name);
    } catch (erreur) {
        console.error(erreur.message);
    }
    console.log(genresname)
    return genresname;       
}

function makeMiniature(idMovie){
    const url = "http://localhost:8000/api/v1/titles/"+idMovie;
    console.log(url);
}


// Lister les balises des différentes catégories
const categories = document.getElementsByClassName('category');
let categoriesText = [];
for (i = 0; i < categories.length; i++) {
    categoriesText.push(categories[i].id);
}
console.log(categoriesText);


async function waitMovieData(url,idContainer, outputDiv = "") {

    let data = getJson(url);
    data.then(data => {""
        if (idContainer === "Best_movie"){
            const bestMovie =  data.results[0]
            makeMovieMiniature(bestMovie,idContainer)

        }else if (idContainer === "Better_rated_movies"){
            const betterRatedMovies = data.results.slice(1,7)
            for (movie of betterRatedMovies){
                makeMovieMiniature(movie,idContainer)
            }

        }
        else if(idContainer === "Action" && !outputDiv ){
            for (movie of data.results){
                makeMovieMiniature(movie,idContainer)
            }
        }
        else if(idContainer === "Thriller"&& !outputDiv ){
            for (movie of data.results){
                makeMovieMiniature(movie,idContainer)
            }
        }else {
            let containerClearer = document.querySelector(`#${outputDiv}`);
            containerClearer.innerHTML = "";
            for (movie of data.results) {
                makeMovieMiniature(movie,outputDiv);
            }
        }
        
        return data.results;
    })
}




function getAllPreloadedContainers(){
    const preloadedContainers = document.querySelectorAll(".preloaded");
    console.log(preloadedContainers);
    return preloadedContainers;
}

function getContainersIDs(containersList){
    let genresIDs = []; 
    for(container of containersList){
        genresIDs.push(container.id);
    }
    console.log(genresIDs);
    return genresIDs;
}

function makeURLRequestFromSelection(selection, everyGenres){
    if (everyGenres.includes(selection)){
        const url = "http://localhost:8000/api/v1/titles/?genre=" + selection + "&page_size=6&sort_by=-imdb_score";
        return url;
    } else {
        const url = "http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=7";
        return url;
    }
    
}

const containerlist = getAllPreloadedContainers();
const containersIDs = getContainersIDs(containerlist);

const everyGenres = getEveryGenres();
everyGenres.then(result => {
    for (id of containersIDs){
        let url = makeURLRequestFromSelection(id, result);
        let jsonfile = waitMovieData(url, id);
    }
    const listCategorySelector = document.querySelectorAll('select');
    for (categorySelector of listCategorySelector){
            
        // Chargement des categories a selectionner
        for (id of result){
            let optionToAdd = document.createElement("option")
            optionToAdd.value = id
            optionToAdd.text = id
            categorySelector.appendChild(optionToAdd)
        }
            
        let categorySelected = "Action";
        let url = makeURLRequestFromSelection(categorySelected,result);
        let jsonfile = waitMovieData(url, categorySelected, `Other${categorySelector.id}`); 

        // Chargement des films suivant la selection
        categorySelector.addEventListener("change", function(){
            let categorySelected = this.value;
            let url = makeURLRequestFromSelection(categorySelected,result);
            let jsonfile = waitMovieData(url, categorySelected, `Other${this.id}`);        
        })
    }
});


