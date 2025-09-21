let board = document.getElementById("board");
let rows = 20;
let cols = 20;

let snake = [{x: 5, y: 5}];
let food = {x: 10, y: 10};
let velocity = {x: 1, y: 0}; // left to right
let gameOver = false;

// Create Grid Cells
function createBoard(){
    board.innerHTML = "";
    for(let y = 0; y < rows; y++){
         for(let x = 0; x < cols; x++){
            let cell = document.createElement("div");
            cell.classList.add("cell"); 

            // SNAKE
            if(snake.some(s => s.x === x && s.y === y)){
                cell.classList.add("snake");
            }

            // FOOD
            if(food.x === x && food.y === y){
                cell.classList.add("food");
            }

            board.appendChild(cell);
         }
    }
}



function update(){
    
    if(gameOver) return;

let head = {x: snake[0].x + velocity.x, y: snake[0].y + velocity.y};


// GAME OVER CONDITIONS
if(head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows || snake.some(s => s.x === head.x && s.y === head.y)){
    alert("Game Over!");
    gameOver = true;
    return;
}

  snake.unshift(head);


  // EAT FOOD
  if(head.x === food.x && head.y === food.y){
      placeFood();
    }
    else{
        snake.pop();
    }
    
    
    createBoard();
}

function placeFood(){
    food = {
       x: Math.floor(Math.random() * cols),
       y: Math.floor(Math.random() * rows) 
    }
}



document.addEventListener("keydown", (e) => {
     if(e.code === "ArrowUp" && velocity.y !== 1){
        velocity = {x: 0, y: -1};
     }
     else if(e.code === "ArrowDown" && velocity.y !== -1){
        velocity = {x: 0, y: 1};
     }
     else if(e.code === "ArrowLeft" && velocity.x !== 1){
        velocity = {x: -1, y: 0};
     }
     else if(e.code === "ArrowRight" && velocity.x !== -1){
        velocity = {x: 1, y: 0};
     }
});


setInterval(update, 200);
createBoard();