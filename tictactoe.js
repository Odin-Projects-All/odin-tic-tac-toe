// Factory function for players
function createPlayer(name, marker) {
    return {name, marker}
}


// IIFE Module for board mechanics
const gameBoard = (() => {
    // Build gameboard in array
    let board = ["", "", "", "", "", "", "", "", ""]

    const getBoard = () => board

    const placeMarker = (index, marker) => {
        if (board[index] === "") {
            board[index] = marker
            return true
        }
        return false 
    }

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""]
    }

    return {getBoard, placeMarker, resetBoard}
})()

// IIFE Module for game flow
const gameController = (() => {
    const player1 = createPlayer("Player 1", "X")
    const player2 = createPlayer("Player 2", "O")
    let currentPlayer = player1
    let gameOver = false

    const winningCombos = [
        Array.of(0, 1, 2),
        Array.of(3, 4, 5),
        Array.of(6, 7, 8),
        Array.of(0, 3, 6),
        Array.of(1, 4, 7),
        Array.of(2, 5, 8),
        Array.of(0, 4, 8),
        Array.of(2, 4, 6)        
    ]

    function checkWin() {
        const board = gameBoard.getBoard()

        for (const combo of winningCombos) {

            const position1 = combo[0]
            const position2 = combo[1]
            const position3 = combo[2]

            if (
                board[position1] === currentPlayer.marker &&
                board[position2] === currentPlayer.marker &&
                board[position3] === currentPlayer.marker
            ) {
                return `${currentPlayer.name} wins!`
            } 
        }

        if (!board.includes("")) {
            return "It's a tie!"
        }

        return false
    }

    const playGame = (index) => {
        if (gameOver) return null

        if (gameBoard.placeMarker(index, currentPlayer.marker)) {
            const result = checkWin()
            if (result) {
                gameOver = true
                return result
            }

            if (currentPlayer == player1) {
                currentPlayer = player2
            } else {
                currentPlayer = player1 
            }
        }
        return null
    }

    const resetGame = () => {
        gameBoard.resetBoard()
        currentPlayer = player1
        gameOver = false
    }

    return {playGame, resetGame}
})()


const displayController = (() => {
    // Build gameboard in html
    const boardContainer = document.querySelector(".board")
    const results = document.querySelector(".results")
    const resultsText = document.querySelector(".results-text")
    const restartBtn = document.querySelector("#restart-btn")

    const renderBoard = () => {
        boardContainer.innerHTML = ""
        const currentBoard = gameBoard.getBoard()

        for (let i = 0; i < currentBoard.length; i++) {
            const card = document.createElement("div")
            card.classList.add("card")
            card.id = `card${i+1}`
            card.textContent = currentBoard[i]

            card.addEventListener("click", () => {
                const result = gameController.playGame(i)
                renderBoard()

                if (result) {
                    resultsText.textContent = result
                    results.showModal()
                }
            })

            boardContainer.appendChild(card)
        }
    }

    restartBtn.addEventListener("click", () => {
        gameController.resetGame()
        results.close()
        renderBoard()
    })

    return {renderBoard}
})()


// Test full game until X wins, then test a tie game
// If game over, reset the game
displayController.renderBoard()