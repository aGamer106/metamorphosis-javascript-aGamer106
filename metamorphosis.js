const dom = {
    isEmpty: function (el) {
        return el.children.length === 0;
    },
    hasClass: function (el, cls) {
        return el.classList.contains(cls);
    },
};

const ui = {
    mixedCardsContainer: null,
    slots: null,
    cards: null,
};

const game = {
    dragged: null,
};

function initDragAndDrop() {
    initElements();
    shuffleCards();
    initDragEvents();
}

function initElements() {
    ui.cards = document.querySelectorAll(".card");
    ui.slots = document.querySelectorAll(".card-slot");
    ui.mixedCardsContainer = document.querySelector(".mixed-cards");

    ui.cards.forEach(function (card) {
        card.setAttribute("draggable", true);
    });
}

function shuffleCards() {
    const mixedCards = ui.mixedCardsContainer.children;

    for (let i = mixedCards.length; i >= 0; i--) {
        ui.mixedCardsContainer.appendChild(mixedCards[(Math.random() * i) | 0]);
    }
}

function initDragEvents() {
    ui.cards.forEach(function (card) {
        initDraggable(card);
    });

    ui.slots.forEach(function (slot) {
        initDropzone(slot);
    });

    initDropzone(ui.mixedCardsContainer);
}

function initDraggable(draggable) {
    draggable.setAttribute("draggable", true);
    draggable.addEventListener("dragstart", handleDragStart);
    draggable.addEventListener("dragend", handleDragEnd);
    draggable.addEventListener("dragenter", handleDragEnter);
    draggable.addEventListener("dragover", handleDragOver);
}

function initDropzone(dropzone) {
    dropzone.addEventListener("dragenter", handleDragEnter);
    dropzone.addEventListener("dragover", handleDragOver);
    dropzone.addEventListener("dragleave", handleDragLeave);
    dropzone.addEventListener("drop", handleDrop);
}

function handleDragStart(e) {
    game.dragged = e.currentTarget;
    console.log("Drag start of", game.dragged);
}

function handleDragEnd() {
    console.log("Drag end of", game.dragged);
    game.dragged = null;
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDragEnter(e) {
    console.log("Drag enter of", e.currentTarget);
    if (game.dragged.classList.contains(e.currentTarget.classList[1]) &&
        e.currentTarget.classList.contains("card-slot")){
        e.currentTarget.classList.add("hover-container");
    }

    else if (e.currentTarget.classList.contains("mixed-cards")){
        e.currentTarget.classList.add("hover-container");
    }
    else if(e.currentTarget.classList.contains("card-slot")){

        e.currentTarget.classList.add("hover-container-wrong");
    }


}

function handleDragLeave(e) {
    console.log("Drag leave of", e.currentTarget);
    e.currentTarget.classList.remove('hover-container');
    e.currentTarget.classList.remove('hover-container-wrong');
}

function handleDrop(e) {
    e.preventDefault();
    const dropzone = e.currentTarget;
    console.log("Drop of", dropzone);
    dropzone.classList.remove(
        'hover-container'
    );
    dropzone.classList.remove(
        'hover-container-wrong'
    );


    if (dom.hasClass(dropzone, "card-slot") && (game.dragged.classList.contains(dropzone.classList[1]))) {
        if (dom.isEmpty(dropzone)) {
            dropzone.appendChild(game.dragged);
        }

    }
    else if (dropzone.classList.contains("mixed-cards")){
            dropzone.appendChild(game.dragged);
        }
    hasWon();
}


function hasWon(){
    let score = 0;
    for(let i = 0; i <= 7; i++){
        if (ui.slots[i].firstChild.classList.contains(ui.slots[i].classList[2])){
            score = score + 1;
        }

    }
    if (score === 8){
        document.getElementById("win").style.opacity = "1";
    }

}


initDragAndDrop();
