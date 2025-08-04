let page =1;
// const apiUrl = `https://picsum.photos/v2/list?${page}&limit=120`;


const nextButton = document.querySelector('button');
const card = document.getElementById('card');

 async function  gallary(currentPage) {

try{ const response =  await fetch(`https://picsum.photos/v2/list?page=${currentPage}&limit=50`);
  const datas = await response.json();
        photo="";
   for(data of datas){

     const  url = data.download_url;

     photo +=`
         <img src= "${url}" />

     
     `

   }
    card.innerHTML=photo;
  }

  
   
  catch(error){
    console.log("fetch error:" ,error)

  }

  
  
 

  
}
  gallary(page);
   
  nextButton.addEventListener('click',()=>{
     page++;
     gallary(page);
     
   });




