let min = document.getElementById('minNum');
let max = document.getElementById('maxNum');
let startBtn = document.getElementById('startBtn');
let inputs = document.getElementById('inputs');
let main = document.getElementById('main');
let addBtn = document.getElementById('addBtn');
let name = document.getElementById('namesinput');
let names = [];
let namelist = document.getElementById('nameslist');
let deleteBtn = document.getElementById('deleteBtn');
let theGame = document.getElementById('theGame');
let guessInput = document.getElementById('PInputs');
let random;
let checkBtn = document.getElementById('checkBtn');
let player = document.getElementById('player');
let result = document.getElementById('result');

theGame.style.display = 'none';

addBtn.addEventListener('click', function addname(){
    names.push(name.value);
    namelist.innerHTML += '<li>'+name.value+'</li>';
    name.value = "";
    if(names.length > 0){
        deleteBtn.style.background = 'red';
        deleteBtn.style.boxShadow = "0px 0px 15px red";
    }else{
        deleteBtn.style.boxShadow = "none";
        deleteBtn.style.background = 'darkred';
    }
})

deleteBtn.addEventListener('click', function deleteName(){{
    if(names.length > 0){
        names.pop();
        namelist.lastElementChild.remove();
    }
    if(names.length > 0){
        deleteBtn.style.background = 'red';
        deleteBtn.style.boxShadow = "0px 0px 15px red";
    }else{
        deleteBtn.style.boxShadow = "none";
        deleteBtn.style.background = 'darkred';
    }
}})

startBtn.addEventListener('click', function startGame(){
    inputs.style.display = 'none';
    theGame.style.display = 'flex';
    random = Math.floor(Math.random() * (Number(max.value) - Number(min.value) +1)) + Number(min.value);
    player.innerText = names[0] + " to play";
});

let i = 0;
checkBtn.addEventListener('click', function check(){
    while(true){
        if(i > names.length - 1){
            i = 0;
        }
        if(Number(guessInput.valuet) == random){
            result.innerText = names[0] + " The winner 🥳";
            break;
        }else if(Number(guessInput.value) > random){
            i++;
            result.innerText = "The number is smaller"
            player.innerText = names[i] + " to play";
        }else if(Number(guessInput.value) < random){
            i++;
            result.innerText = "The number is The number is larger";
            player.innerText = names[i] + " to play";
        }
    }
})