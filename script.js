let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6],
];

boxes.forEach((box)=>{
box.addEventListener("click",()=>{

if(turnO){
box.innerText="O";
turnO=false;
}else{
box.innerText="X";
turnO=true;
}

box.disabled=true;

checkWinner();

});
});

const checkWinner = () => {

for(let pattern of winPatterns){

let pos1 = boxes[pattern[0]].innerText;
let pos2 = boxes[pattern[1]].innerText;
let pos3 = boxes[pattern[2]].innerText;

if(pos1 != "" && pos2 != "" && pos3 != ""){

if(pos1 === pos2 && pos2 === pos3){
msg.innerText = "Winner is " + pos1;
disableBoxes();
}

}

}

};

const disableBoxes = ()=>{
boxes.forEach((box)=>{
box.disabled=true;
});
};

const enableBoxes = ()=>{
boxes.forEach((box)=>{
box.disabled=false;
box.innerText="";
});
};

resetBtn.addEventListener("click",()=>{
turnO=true;
enableBoxes();
msg.innerText="";
});
