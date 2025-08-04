const counterDisplay = document.getElementById("counter");
const  increaseBtn = document.getElementById("increase");
const  decreaseBtn = document.getElementById("decrease");
const  reset = document.getElementById("reset");


let count = 0;

updateDisplay=()=>{
    counterDisplay.textContent=count;

}


increaseBtn.addEventListener('click', ()=>{    
    count++
    updateDisplay();

})

decreaseBtn.addEventListener('click', function(){
     count--
     updateDisplay();

})


reset.addEventListener('click', ()=>{
    count=0;
    updateDisplay();
})