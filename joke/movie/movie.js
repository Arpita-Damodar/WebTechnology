const apiKey= "9f191a2d"


const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieList = document.getElementById("movieList");


searchBtn.addEventListener("click", () =>{
    const query = searchInput.value.trim(); //tt3896198 

    if(query !== ""){
                fetchMovies(query);
             
    }
    else{
        movieList.innerHTML= "<P>please enter movie ID</P>"; 

    }
});

async function fetchMovies(query){
    try{
        const response = await fetch(`https://www.omdbapi.com/?i=${query}&apikey=${apiKey}`);

        const data = await  response.json();
        console.log(data);

       if (data.Response === "True") {
            displayMovies(data);
        } else {
            movieList.innerHTML = `<p style="color:red;">${data.Error}</p>`;
        }
    }
    catch(error){
        movieList.innerHTML=" <p>${data.Error}</p>";
    }

    function displayMovies(movie){
            movieList.innerHTML = "";
            const movieItem = document.createElement("div");
        movieItem.classList.add("movies");

        movieItem.innerHTML=` <div class="movie-details">
                <h4>${movie.Title}</h4>
                <p>Year: ${movie.Year}</p>
            </div>`

                    movieList.appendChild(movieItem);


    }
}