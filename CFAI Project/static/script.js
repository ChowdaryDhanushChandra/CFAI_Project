let board = ["","","","","","","","",""];
let gameOver = false;

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

function createBoard(){
    boardDiv.innerHTML = "";

    board.forEach((cell,index)=>{
        const div = document.createElement("div");
        div.classList.add("cell");
        div.innerText = cell;
        div.addEventListener("click",()=>playerMove(index));
        boardDiv.appendChild(div);
    });
}

function playerMove(index){

    if(board[index] !== "" || gameOver)
        return;

    board[index] = "X";
    createBoard();

    fetch('/move',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify({board})
    })
    .then(res=>res.json())
    .then(data=>{
        board = data.board;
        createBoard();

        if(data.winner){
            statusText.innerText =
                data.winner === "Draw"
                ? "Game Draw!"
                : data.winner + " Wins!";
            gameOver = true;
        }
    });
}

function resetGame(){
    board = ["","","","","","","","",""];
    gameOver = false;
    statusText.innerText = "";
    createBoard();
}

createBoard();