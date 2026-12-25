const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

let btnStart = document.querySelector(".btn-start");
let startGameModal = document.querySelector(".start-game");
let modal = document.querySelector(".modal");
let btnRestart = document.querySelector(".btn-restart");
let gameOverModal = document.querySelector(".game-over");

let scoreGameDetails = document.querySelector("#score-game-details");
let timeGameDetails = document.querySelector("#time-game-details");
let highScoreGameDetails = document.querySelector("#high-score-game-details");

let highScore = 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerHTML = JSON.parse(localStorage.getItem("HighestScore"));


const board = document.querySelector(".board");
const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let food = { x: (Math.floor(Math.random() * rows)), y: (Math.floor(Math.random() * cols)) };

let interval = null;
let timerIntervalId = null;

const blocks = [];
let snake = [
    { x: 1, y: 3 }
];

let direction = "right";

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    

    if (direction === "left") {
        head = { x: snake[0].x, y: (snake[0].y - 1) };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: (snake[0].y + 1) };
    } else if (direction === "down") {
        head = { x: (snake[0].x + 1), y: snake[0].y };
    } else if (direction === "up") {
        head = { x: (snake[0].x - 1), y: snake[0].y };
    }

    const isCollision = snake.some((segment)=> {
        return (head.x === segment.x && head.y === segment.y)
    })

    if (head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols || isCollision) {
        clearInterval(interval);
        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";

        scoreGameDetails.innerHTML = score;
        timeGameDetails.innerHTML= time;
        highScoreGameDetails.innerHTML = JSON.parse(localStorage.getItem("HighestScore"));

        return;
    }

    if (food.x === head.x && food.y === head.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = { x: (Math.floor(Math.random() * rows)), y: (Math.floor(Math.random() * cols)) };
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score += 10;
        scoreElement.innerHTML = score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("HighestScore", JSON.stringify(score));
        }
    }

    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    snake.unshift(head);
    snake.pop();
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if (e.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    } else if (e.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    } else if (e.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    }
})

btnStart.addEventListener("click", () => {
    interval = setInterval(() => {
        render();
    }, 300);

    modal.style.display = "none";

    timerIntervalId = setInterval(()=>{
        let [min, sec] = time.split("-").map(Number);

        if(sec === 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerHTML = time;
    }, 1000)
})

btnRestart.addEventListener("click", restartGame)

function restartGame() {
    modal.style.display = "none";
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })

    direction = "down";
    score = 0;
    scoreElement.innerHTML = score;
    time = `00-00`;
    timeElement.innerHTML = time;
    highScoreElement.innerHTML = highScore;

    snake = [{ x: 1, y: 3 }];
    food = { x: (Math.floor(Math.random() * rows)), y: (Math.floor(Math.random() * cols)) };

    interval = setInterval(() => {
        render();
    }, 300);
}