let rows = 30; 
let cols = 30; 
let playing = false; 

let timer;  
let reproductionTime = 300; 

let grid = new Array(rows);
let nextGrid = new Array(rows);

document.addEventListener('DOMContentLoaded', () => {
    createTable();
    initializeGrids();
    resetGrids();
    setupControlButtons();
});

function resetGrids() {
    for (let i = 0; i < rows; i++) {       
        for (let j = 0; j < cols; j++) {
            grid[i][j] = 0;
            nextGrid[i][j] = 0;
        }
    }
}

function initializeGrids() {
    for (let i = 0; i < rows; i++) {
        grid[i] = new Array(cols);
        nextGrid[i] = new Array(cols);
    }
}

function createTable() {
    let gridContainer = document.getElementById("gridContainer");
    if (!gridContainer) {
        console.error("Problem: no div for the grid table!");
        return;
    }
    let table = document.createElement("table");

    for (let i = 0; i < rows; i++) {
        let tr = document.createElement("tr");
        for (let j = 0; j < cols; j++) {
            let cell = document.createElement("td");
            cell.setAttribute("id", i + "_" + j);
            cell.setAttribute("class", "dead");
            cell.onclick = cellClickHandler;
            tr.appendChild(cell);
        }
        table.appendChild(tr);
    }
    gridContainer.appendChild(table);
}

function cellClickHandler() {
    let rowcol = this.id.split("_");
    let row = rowcol[0];
    let col = rowcol[1];
    let classes = this.getAttribute('class');
    if (classes.indexOf('live') > -1) {
        this.setAttribute('class', 'dead');
        grid[row][col] = 0;
    } else {
        this.setAttribute('class', 'live');
        grid[row][col] = 1;
    }
}

function setupControlButtons() {
    let startButton = document.querySelector('#start');
    let stopButton = document.querySelector('#stop');
    let clearButton = document.querySelector('#clear');
    let rButton = document.querySelector('#random');
    
    let speedSlider = document.querySelector('#speedRange');

    startButton.onclick = () => {
        if (playing) {
            playing = false;
            startButton.innerHTML = 'Continue';
            clearTimeout(timer);
        } else {
            playing = true;
            startButton.innerHTML = 'Pause';
            play();
        }
    };

    stopButton.onclick = () => {
        playing = false;
        startButton.innerHTML = "Start";
        clearTimeout(timer);
    };

    clearButton.onclick = () => {
        playing = false;
        startButton.innerHTML = "Start";
        clearTimeout(timer);
        resetGrids();
        updateView();
    };

    rButton.onclick = () => {
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                grid[i][j] = Math.floor(Math.random() * 2);
                let cell = document.getElementById(i + '_' + j);
                if (grid[i][j] == 1) cell.setAttribute('class', 'live');
                else cell.setAttribute('class', 'dead');
            }
        }
    };

    speedSlider.oninput = function() {
        reproductionTime = 520 - this.value; 
    };
}

function play() {
    computeNextGen();

    if (playing) {
        timer = setTimeout(play, reproductionTime);
    }
}

function computeNextGen() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            applyRules(i, j);
        }
    }
    copyAndResetGrid(); 
    updateView();
}

function copyAndResetGrid() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            grid[i][j] = nextGrid[i][j];
            nextGrid[i][j] = 0;
        }
    }
}

function updateView() {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            let cell = document.getElementById(i + '_' + j);
            if (grid[i][j] == 0) {
                cell.setAttribute('class', 'dead');
            } else {
                cell.setAttribute('class', 'live');
            }
        }
    }
}

function applyRules(row, col) { 
    let numNeighbors = countNeighbors(row, col);
    let cell = grid[row][col];

    if (cell == 1) {
        if (numNeighbors == 2 || numNeighbors == 3) {
            nextGrid[row][col] = 1;
        } else {
            nextGrid[row][col] = 0;
        }
    } else if (cell == 0) {
        if (numNeighbors == 3) {
            nextGrid[row][col] = 1;
        } else {
            nextGrid[row][col] = 0;
        }
    }
}

function countNeighbors(row, col) {
    let count = 0;

    if (row - 1 >= 0) { 
        if (grid[row - 1][col] == 1) count++;
    }
    if (row - 1 >= 0 && col - 1 >= 0) { 
        if (grid[row - 1][col - 1] == 1) count++;
    }
    if (row - 1 >= 0 && col + 1 < cols) {
        if (grid[row - 1][col + 1] == 1) count++;
    }
    if (col - 1 >= 0) {
        if (grid[row][col - 1] == 1) count++;
    }
    if (col + 1 < cols) {
        if (grid[row][col + 1] == 1) count++;
    }
    if (row + 1 < rows) {
        if (grid[row + 1][col] == 1) count++;
    }
    if (row + 1 < rows && col - 1 >= 0) {
        if (grid[row + 1][col - 1] == 1) count++;
    }
    if (row + 1 < rows && col + 1 < cols) {
        if (grid[row + 1][col + 1] == 1) count++;
    }
    return count;
}