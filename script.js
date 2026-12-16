//The Games gameboard is stored as an array
let GameBoard=(()=>{
    const rows =3;
    const columns = 3;
    const board = [];

    for(i=0; i< rows; i++){
        board[i] = [];
        for(let j =0; j<columns; j++){
            board[i].push(Cell());
        }
    }
    const getBoard = ()=>board;
    const dropLetter = (columns,rows,playermarker)=>{
        let singleCell = board[rows][columns]
    if(singleCell.getValue() == null){
        singleCell.setValue(playermarker);
    }
    else{
        console.log("box already taken");
    }
    }
    const printBoard =()=>{
        const boardWithCellValues = board.map((row)=>row.map((cell)=>cell.getValue()));
        console.log(boardWithCellValues);
    };

    const getMarkerEach = (column,row)=>{
     return board[column][row].getValue();
    }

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
 GameController = ((
    playerOneName = "Player One",
    playerTwoName = "Player Two"
)=>{

  const players = [
    {
      name: playerOneName,
      marker: "X",
    },
    {
      name: playerTwoName,
      marker: "O",
    },
  ];

  let activePlayer = players[0];

const switchPlayer = ()=>{
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
}
  const getActivePlayer = () => activePlayer;
  const printNewTurn = ()=>{
    console.log(`${getActivePlayer().name}'s turn`)
    GameBoard.printBoard();
  };
  
  const playRound =(column,row)=>{
    GameBoard.dropLetter(column,row,getActivePlayer().marker)
    /*  The logic that controls which player wins the game*/
    const winningCombinations = [
      // Rows
      [[0,0], [0,1], [0,2]],
      [[1,0], [1,1], [1,2]],
      [[2,0], [2,1], [2,2]],
      // Columns
      [[0,0], [1,0], [2,0]],
      [[0,1], [1,1], [2,1]],
      [[0,2], [1,2], [2,2]],
      // Diagonals
      [[0,0], [1,1], [2,2]],
      [[0,2], [1,1], [2,0]]
    ];
    const checkWin = () => {
      return winningCombinations.some(combination => {
        // We look at one winning line at a time
        const [a, b, c] = combination;
        
        // Grab the markers from the board using those coordinates
        const markerA = GameBoard.getMarkerEach(a[0], a[1]);
        const markerB = GameBoard.getMarkerEach(b[0], b[1]);
        const markerC = GameBoard.getMarkerEach(c[0], c[1]);
        
        // Check if they match and aren't empty
        if((markerA !== null && markerA === markerB && markerB === markerC) == true){
          console.log("You win");
          GameBoard.clearBoard();
        }
        
      });
    };
    printNewTurn();
        checkWin();
    switchPlayer();

  }

return {playRound,getActivePlayer}
}
)();


