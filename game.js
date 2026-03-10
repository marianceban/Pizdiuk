const suits = ["♠","♥","♦","♣"];
const values = ["6","7","8","9","10","J","Q","K","A"];

let deck = [];
let player = [];
let opponent = [];
let tableCard = null;

let playerTurn = true;
let skipNextTurn = false;

function createDeck(){
    deck=[];
    suits.forEach(suit=>{
        values.forEach(value=>{
            deck.push({value:value,suit:suit});
        });
    });
    deck.sort(()=>Math.random()-0.5);
}

function dealCards(){
    player=[];
    opponent=[];
    for(let i=0;i<5;i++){
        player.push(deck.pop());
        opponent.push(deck.pop());
    }
    tableCard = deck.pop();
}

function cardColor(card){
    return (card.suit==="♥"||card.suit==="♦") ? "red":"";
}

function render(){
    document.getElementById("tableCard").innerHTML =
        tableCard.value+tableCard.suit;

    document.getElementById("opponentCount").innerText = opponent.length;

    let html="";
    player.forEach((card,index)=>{
        html+=`<div class="card ${cardColor(card)}" onclick="playCard(${index})">
        ${card.value}${card.suit}
        </div>`;
    });
    document.getElementById("playerHand").innerHTML=html;
}

function checkWin(){
    if(player.length===0){
        document.getElementById("status").innerText="🎉 You win!";
        playerTurn=false;
        return true;
    }
    if(opponent.length===0){
        document.getElementById("status").innerText="💀 Opponent wins!";
        playerTurn=false;
        return true;
    }
    return false;
}

function playCard(index){
    if(!playerTurn) return;

    if(skipNextTurn){
        document.getElementById("status").innerText="You must skip this turn!";
        skipNextTurn=false;
        playerTurn=false;
        setTimeout(opponentTurn,800);
        return;
    }

    let card=player[index];

    if(card.value===tableCard.value || card.suit===tableCard.suit){
        tableCard=card;
        player.splice(index,1);

        applyEffect(card,"opponent");

        if(checkWin()) return;

        playerTurn=false;
        document.getElementById("status").innerText="Opponent thinking...";
        render();
        setTimeout(opponentTurn,800);
    }else{
        document.getElementById("status").innerText="Invalid card";
    }
}

function drawCard(){
    if(!playerTurn) return;

    if(skipNextTurn){
        document.getElementById("status").innerText="You must skip this turn!";
        skipNextTurn=false;
        playerTurn=false;
        setTimeout(opponentTurn,800);
        return;
    }

    player.push(deck.pop());
    document.getElementById("status").innerText="You drew a card";
    playerTurn=false;
    render();
    setTimeout(opponentTurn,800);
}

function opponentTurn(){
    if(skipNextTurn){
        document.getElementById("status").innerText="Opponent skips this turn!";
        skipNextTurn=false;
        playerTurn=true;
        render();
        return;
    }

    for(let i=0;i<opponent.length;i++){
        let card=opponent[i];
        if(card.value===tableCard.value || card.suit===tableCard.suit){
            tableCard=card;
            opponent.splice(i,1);
            document.getElementById("status").innerText=
            "Opponent played "+card.value+card.suit;

            applyEffect(card,"player");

            if(checkWin()) return;

            playerTurn=true;
            render();
            return;
        }
    }

    opponent.push(deck.pop());
    document.getElementById("status").innerText="Opponent had no card and drew";
    playerTurn=true;
    render();
}

function applyEffect(card,target){
    let targetHand = target==="player"?player:opponent;

    if(card.value==="6"){
        targetHand.push(deck.pop());
        skipNextTurn=true;
    }

    if(card.value==="7"){
        targetHand.push(deck.pop());
        targetHand.push(deck.pop());
        skipNextTurn=true;
    }

    if(card.value==="9" && card.suit==="♦"){
        for(let i=0;i<5;i++){
            targetHand.push(deck.pop());
        }
        skipNextTurn=true;
    }
}

function startGame(){
    document.getElementById("status").innerText="Your turn";
    createDeck();
    dealCards();
    playerTurn=true;
    skipNextTurn=false;
    render();
}

startGame();