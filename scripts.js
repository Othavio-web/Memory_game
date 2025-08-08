// Variáveis de estado

let flippedCards = [] //array armazena cartas viradas (max duas)
let matchedPairs = 0; // pares encontrados
let attempts = 0 // contador de tentativas do jogador
let isCheckingPairs = false // trava o jogo enquanto verifica o par 

// lista de emojis

const cardItems = [
    {id: 1, content:"😎", mached : false},
    {id: 2, content:"😍", mached : false},
    {id: 3, content:"🫡", mached : false},
    {id: 4, content:"🤔", mached : false},
    {id: 5, content:"🚀", mached : false},
    {id: 6, content:"🏎", mached : false},
    {id: 7, content:"🔬", mached : false},
    {id: 8, content:"🔭", mached : false},
    {id: 9, content:"😎", mached : false},
    {id: 10, content:"😍", mached : false},
    {id: 11, content:"🫡", mached : false},
    {id: 12, content:"🤔", mached : false},
    {id: 13, content:"🚀", mached : false},
    {id: 14, content:"🏎", mached : false},
    {id: 15, content:"🔬", mached : false},
    {id: 16, content:"🔭", mached : false}
]

function shuffleCards(array){
    const shuffled = array.sort(()=> (math().randon() > 0.5? 1 : -1))// se valor positivo vai depois, se negativo vai antes
    return shuffled
}

shuffleCards(cardItems)