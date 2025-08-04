const searchBtn = document.getElementById('searchBtn');
const userInput = document.getElementById('username');
const userInfo = document.getElementById('user-info');
const errorMessage = document.getElementById('error-message');

searchBtn.addEventListener('click',()=>{
    const username =  userInput.value.trim();
    if(username){
        fetchdetails(username);
    }
});

async function fetchdetails(username) {
    const apiURL = `https://api.github.com/users/${username}`;


    try{
        const response = await fetch(apiURL);
        if(!response.Ok){
            if(response.status===404){
                showError('ueser not found');

            }
            else{
                showError('try again');
            }
            const data = await response.json();
           console.log(data);
           displayUser(data);


        }





    }
    catch(error){
    showError('Network error. Please check your connection.');
 
    }
    
}

function displayUser(data){
     errorMessage.classList.add('hidden');
  userInfo.classList.remove('hidden');
     

  userInfo.innerHTML=`
   <h1> ${data.login}</h1>
   <img src="${data.avatar_url}">
   <p>${data.followers}</p>

  `

}

function showError(message) {
  userInfo.classList.add('hidden');
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
}



