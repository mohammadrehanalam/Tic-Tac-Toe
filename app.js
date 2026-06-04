let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset");
let newButton = document.querySelector("#new");
let para = document.querySelector("#para");
let messageContainer = document.querySelector("#messageContainer");

let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "X";
            turnO = false;
        } else {
            box.innerText = "O";
            turnO = true;
        }

        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {

            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return true;
            }
        }
    }
    return false;
};

const showWinner = (winner) => {
    para.innerText = `CONGRATULATIONS! WINNER IS ${winner}`;
    messageContainer.classList.remove("hide");
    newButton.classList.remove("hide");
    resetButton.classList.add("hide");

    disableBoxes();
};

const gameDraw = () => {
    para.innerText = "Game was a Draw!";
    messageContainer.classList.remove("hide");
    newButton.classList.remove("hide");

    disableBoxes();
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const resetTheGame = () => {
    turnO = true;
    count = 0;

    enableBoxes();

    messageContainer.classList.add("hide");
    newButton.classList.add("hide");
    resetButton.classList.remove("hide");
};

newButton.addEventListener("click", resetTheGame);
resetButton.addEventListener("click", resetTheGame);
