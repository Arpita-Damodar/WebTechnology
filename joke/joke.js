const jokeE1 = document.getElementById('joke');
const jokeBtn = document.getElementById('get-joke');


jokeBtn.addEventListener('click', generateJoke);


//fetch joke

async function generateJoke() {

    try{
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        const data = await response.json();
        console.log(data)
         jokeE1.textContent = `${data.setup} 😂 ${data.punchline}`;

    }
    catch(error){
                jokeEl.textContent = "Oops! Couldn't fetch a joke. Try again later.";
        console.error(error);


    }
    

}