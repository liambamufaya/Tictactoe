//The Games gameboard is stored as an array
let GameBoard=(()=>{
    const rows =3;
    const columns = 3;
    const board = [];

    for(i=0; i< rows; i++){
        board[i] = [];
        for(let j =0; j<columns; j++){
            board[i].push(Cell())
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
    return {printBoard,getBoard,dropLetter}
})();

//Each box contains a value
function Cell(){
  let x = "x";
  let o = "o";
    let value = null;

    let getValue = ()=> value;
    let setValue = (playermarker)=> {
      if (playermarker.toLowerCase() == x || playermarker.toLowerCase() == o){
        value = playermarker;
      }
      }
    return {setValue,getValue}
}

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
    GameBoard.printBoard();
    console.log(`${getActivePlayer().name}'s turn`)
  };

  const playRound =(column,row)=>{
    GameBoard.dropLetter(column,row,getActivePlayer().marker)
    switchPlayer();
    printNewTurn();

  }

return {playRound,getActivePlayer}
}
)();
