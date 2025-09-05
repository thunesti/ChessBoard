const chessBoard = document.getElementById('chessboard');
    let fields = '';

    for (let row=0; row < 8; row++)
        {for (let col=0; col < 8; col++)
        if ((row + col) %2 === 0) {
            fields += `<div class="white"></div>`;
        } else {
            fields += `<div class="black"></div>`;
        }
    }

    chessBoard.innerHTML = fields;
