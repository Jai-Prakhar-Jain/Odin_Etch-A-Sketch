const container = document.getElementById("container");
const button = document.getElementById("button");

button.addEventListener("click", newGrid);

function newGrid() {
    let size = Number(prompt("Enter grid size (1-100):"));

    if (isNaN(size) || size < 1 || size > 100) {
        return;
    }
    button.innerText="Reset\n\n Etch-A-Sketch";
    container.innerHTML = ""; // Remove previous grid

    createGrid(size);
}

function createGrid(size) {
    for (let i = 0; i < size; i++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.addEventListener("mouseover", () => {
                cell.classList.add("hover");
            });

            row.appendChild(cell);
        }

        container.appendChild(row);
    }
}