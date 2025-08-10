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

//objetivo de embaralhar as cartas
function shuffleCards(array){
    const shuffled = array.sort(()=> (math().randon() > 0.5? 1 : -1))// se valor positivo vai depois, se negativo vai antes
    return shuffled
}



function createCard(card){
    //cria elemento principal da carta
    const cardElement = document.createElement("div")
    cardElement.className = "card"

    //cria elemento emoji
    const emoji = document.createElement("span")
    emoji.className = "card-emoji"
    emoji.content = card.content

    //add elemento no card

    cardElement.appendChild(emoji)

    //add elemento de click na carta
    cardElement.addEventListener("click", ()=>handleCardClick(cardElement, card))

    return cardElement
}

//objetivo de renderizar as cartas
function renderCards(){
    const deck = document.getElementById("deck")
    deck.innerHTML=""
    const cards = shuffleCards(cardItems)
    cards.array.forEach(element => {
        const cardElement = createCard(element)
        deck.appendChild(cardElement)
    });
}

function handleCardClick(cardElement, card){    // ignora click quando verifica o par ou se já foi revelada
    if(isCheckingPairs||cardElement.classList.contains("revealed")){
        return
    }
    //add classe que revela o conteudo
    cardElement.classList.add("revealed")

    //add no array as cartas viradas
    flippedCards.push({cardElement, card})

    if(flippedCards.length===2){
        isCheckingPairs = true;
        attempts++

        //selecionar cartas viradas
        const [firstCard, secondCard] = flippedCards

        if(firstCard.content==secondCard.content){
            matchedPairs++

            cardItems.forEach((item)=>{
                if(item.contem===firstCard.card.content){
                    item.mached = true
                }
            })

            liberaProximaTentativa()

            const toFind = cardItems.find(item=> item===false)
            if(!toFind){
                alert("Você encontrou todos os pares!")
            }
        }else{
            setTimeout(()=>{
                firstCard.cardElement.classList.remove("revealed")
                secondCard.cardElement.classList.remove("revealed")
                liberaProximaTentativa()               
            }, 1000)
            
        }
    }
}

function resetGame(){
    flippedCards = []
    isCheckingPairs = false
    matchedPairs=0
    attempts=0
    cardItems.forEach((item)=>{item.mached=false})
    renderCards()
    updateStats()
}

function updateStats(){
    document.getElementById("stats").textContent = `${matchedPairs} acertos de ${attempts} tentativas`
}

function initGame(){
    renderCards()

    document.getElementById("restart").addEventListener("click", resetGame)
}

function liberaProximaTentativa(){
    flippedCards = []
    isCheckingPairs = false
    updateStats()
}

initGame()