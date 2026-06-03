let boxes=document.querySelectorAll(".box");
let resetButton=document.querySelector("#reset");
let newButton=document.querySelector("#new");
let para=document.querySelector("#para");
let messageContainer=document.querySelector("#messageContainer");
let turnO=true;
count=0;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,7],
    [6,7,8]
];
const resetGame = () => {
 turnO=true;

}
boxes.forEach((box) => {
    box.addEventListener("click",()=>{//box was clicked
        if (turnO) {
            box.innerText="X";
            turnO=false;
        }else{
            box.innerText="O";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
        count++;
        let isWinner=checkwinner();
if(count==9 && !isWinner){
    gameDraw();
}
    });
});
const gameDraw = () => {
para.innerText=`Game was a Draw.`;
messageContainer.classList.remove("hide");
newButton.classList.remove("hide");
disableBoxes();
}
const showWinner = (winner) => {
  para.innerText=`CONGRATULATIONS WINNER IS ${winner} `;
  messageContainer.classList.remove("hide");
  newButton.classList.remove("hide");
  resetButton.classList.add("hide");
  disableBoxes();
}
const checkwinner = () => {
    for (let pattern of winPatterns) {
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if (pos1val===pos2val && pos2val===pos3val) {
                console.log("WINNER!",pos1val);
                showWinner(pos1val);
            }
        }
    }
}
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resettheGame = () => {
    turnO=true;
    enableBoxes();
    messageContainer.classList.add("hide");
    newButton.classList.add("hide");
    resetButton.classList.remove("hide");
}
newButton.addEventListener("click", resettheGame);
resetButton.addEventListener("click", resettheGame);
