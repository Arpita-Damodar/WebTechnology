//promisses

let pizzaorder = new Promise((resolve,reject) =>{
    let isPizzaReady = false;
    if(isPizzaReady){
        resolve("pizza is ready:)");
    }
    else{
        reject("pizza is not yet ready");
    }
});

pizzaorder
.then((msg)=>{
    console.log(msg);
})
.catch((msg)=>{
    console.log(msg);
});

//promise with settimeout

let cofee = new Promise((resolve,reject)=>{
    console.log("preparing your cofee");
    setTimeout(()=>{
        resolve("your cofee is ready")

    },3000);
});

cofee
.then((msg)=>{
    console.log(msg);
})


// fetch

fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
.then(mes =>  {
    if(!mes.ok){
        throw new Error("could not fecth resource");
         
    }
    return mes.json();
} )
.then(data => console.log(data.id))
.catch(error => console.log(error))

// using async and await
fecthData();
async  function fecthData(){
    try{
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");

        if(!response.ok){
          throw new Error("could not fecth data");   
        }
        const data = await response.json();
        console.log(data.order);

        
    }
    catch(error){
        console.log(error)

    }
}
