//The Games gameboard is stored as an array
let GameBoard=(()=>{
    const rows =3;
    const columns = 3;
    const board = [];

    // Create a 3x3 grid of the gameboard
    for(let i=0; i< rows; i++){
        board[i] = [];
        for(let j =0; j<columns; j++){
            board[i].push(Cell());
        }
    }
    // Get the board
    const getBoard = ()=>board;
    // Drop the required letter
    const dropLetter = (column,row,playermarker)=>{
        let singleCell = board[row][column]
   //Check if the cell to drop the letter is already taken 
    if(singleCell.getValue() == null){
        singleCell.setValue(playermarker);
        return true;
    }
    else{
        console.log("box already taken");
        return false;
    }
    }
    // Renders the board on the console 
    const printBoard =()=>{
        const boardWithCellValues = board.map((row)=>row.map((cell)=>cell.getValue()));
        console.log(boardWithCellValues);
    };
    // Gets the value from each cell
    const getMarkerEach = (column,row)=>{
     return board[row][column].getValue();
    }

    // Clears the contents of the board
    const clearBoard = ()=>{  
    for(let i=0; i< rows; i++){
        for(let j =0; j<columns; j++){
            board[i][j].setValue(null);
        }
    }
  }
    return {printBoard,getBoard,dropLetter,getMarkerEach,clearBoard}
})();

//Each box contains a value
function Cell(){
    let value = null;
    let getValue = ()=> value;
    let setValue = (playermarker)=> (value = playermarker);
    return {setValue,getValue}
}

//Controls the flow of the game
 const GameController = ((
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) => {
  const players = [
    { name: playerOneName, marker: "X" },
    { name: playerTwoName, marker: "O" },
  ];

  let activePlayer = players[0];
  let gameOver = false;
  let message = "";

  // Each line is [column, row] pairs
  const winningCombinations = [
    [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],
    [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],
    [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]],
  ];

  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const getActivePlayer = () => activePlayer;
  const getMessage = () => message;
  const isGameOver = () => gameOver;

  const checkWin = () =>
    winningCombinations.some(([a, b, c]) => {
      const mA = GameBoard.getMarkerEach(a[0], a[1]);
      const mB = GameBoard.getMarkerEach(b[0], b[1]);
      const mC = GameBoard.getMarkerEach(c[0], c[1]);
      return mA !== null && mA === mB && mB === mC;
    });

  const checkTie = () =>
    GameBoard.getBoard().every(row => row.every(cell => cell.getValue() !== null));

  const playRound = (column, row) => {
    if (gameOver) return;

    // Stop here if the cell is taken (don't switch players)
    if (!GameBoard.dropLetter(column, row, activePlayer.marker)) return;

    if (checkWin()) {
      gameOver = true;
      message = `${activePlayer.name} wins!`;
      return;
    }
    if (checkTie()) {
      gameOver = true;
      message = "It's a tie!";
      return;
    }
    switchPlayer();
  };


  const reset = () => {
    GameBoard.clearBoard();
    activePlayer = players[0];
    gameOver = false;
    message = "";
  };

  return { playRound, getActivePlayer, getMessage, isGameOver, reset };
})();

function ScreenController() {
  const playerTurnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");
  const restartBtn = document.querySelector(".restart");  

  const updateScreen = () => {
    boardDiv.textContent = "";

    const board = GameBoard.getBoard();
    playerTurnDiv.textContent = GameController.isGameOver()
      ? GameController.getMessage()
      : `${GameController.getActivePlayer().name}'s turn...`;

    board.forEach((row, rowIndex) => {
      row.forEach((cell, colIndex) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = colIndex;
        cellButton.dataset.row = rowIndex;
        cellButton.textContent = cell.getValue() ?? "";
        boardDiv.appendChild(cellButton);
      });
    });
  };

  boardDiv.addEventListener("click", (e) => {
    const { column, row } = e.target.dataset;
    if (column === undefined || row === undefined) return; // clicked a gap
    GameController.playRound(column, row);
    updateScreen();
  });

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      GameController.reset();
      updateScreen();
    });
  }

  updateScreen();
}

ScreenController();
