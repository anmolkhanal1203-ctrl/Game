let players = ["You", "Computer 1", "Computer 2", "Computer 3"];
let roles = ["Raja", "Rani", "Police", "Chor"];
let gold = [0, 0, 0, 0];
let roundGold = [0, 0, 0, 0];
let round = 0;
let decisionMade = false; // police ley multiple decision lina bata prevent garna lai
let playersCards = [];
let policeIndex; // stores the position of police and chor in playercards array
let chorIndex;

const play = document.querySelector("#play");
const decide = document.querySelector("#decide");
const total = document.querySelector("#total");
const decisionBox = document.querySelector("#decisionBox");
const submit = document.querySelector("#submit");
const message = document.querySelector("#message");
const playerChoice = document.querySelector("#playerChoice");
const scoreboard = document.querySelector("#Scoreboard");
const goldLedger = document.querySelector("#goldLedger");
const goldResults = document.querySelector("#goldResults");

function ComputerPlay() {
    let availableCards = [...roles];
    for (let i = 0; i < 4; i++) {
        let random = Math.floor(Math.random() * availableCards.length);
        let selected = availableCards.splice(random, 1); /* removes an element from an array
         and returns the removed element inside another array.
         tesaile availablecard array ma roles use gareko*/
        playersCards.push(selected[0]);
    }
}

function UserPlay() {
    console.log("Your Card Is:", playersCards[0]);
}

function FindRoles() {
    policeIndex = playersCards.indexOf("Police");
    chorIndex = playersCards.indexOf("Chor");
} // finds the positions of Police and Chor.

function PoliceDecision() {
    if (policeIndex === 0) { /* First, it checks whether Police is at index 0.
         kinaki playerscards[0] is you. */
        message.innerHTML = "You are Police! Click Decide.";
        decide.style.display = "block";
    }
    else {
        let choices = [];
        for (let i = 0; i < 4; i++) {
            if (i !== policeIndex) {
                choices.push(i);
            }
        }
        let random = Math.floor(Math.random() * choices.length); // select randomly 
        let choice = choices[random];
        message.innerHTML = players[policeIndex] + " is Police and has made a decision.";
        decisionMade = true;
        CalculateGold(choice);
    }
}

function CalculateGold(choice) {
    roundGold = [0, 0, 0, 0];

    for (let i = 0; i < 4; i++) {
        if (playersCards[i] === "Raja") {
            roundGold[i] = 1000;
        }
        else if (playersCards[i] === "Rani") {
            roundGold[i] = 500;
        }
    }

    if (choice === chorIndex) {
        roundGold[policeIndex] = 100;
    }
    else {
        roundGold[chorIndex] = 100;
    }
    ShowScoreboard();
}

function ShowScoreboard() {
    round++;

    for (let i = 0; i < 4; i++) {
        gold[i] += roundGold[i];
    }

    let row = document.createElement("tr"); // naya row created garxa table ma 
    row.innerHTML = `
        <td>${round}</td>         
        <td>${roundGold[0]}</td>
        <td>${roundGold[1]}</td>
        <td>${roundGold[2]}</td>
        <td>${roundGold[3]}</td>
    `;/* First row: Round number.
         2nd row: comp-1 & go on ... 
         $ esko kam js ko variable string ma halna kam laghxa */

    scoreboard.appendChild(row); // insert element in html scoreboard
}

play.addEventListener("click", function() {
    playersCards = [];
    roundGold = [0, 0, 0, 0];
    decisionMade = false;
    decisionBox.style.display = "none";
    decide.style.display = "none"; // decision box and decide button hide garxa.
    playerChoice.value = "";
    message.innerHTML = ""; // previously selected player ra message clear gardinxa
    ComputerPlay(); // 4 ota card distributesgarxa each lai one 
    UserPlay(); //  card display garxa console ma i.e. player-you
    FindRoles(); //  police rw chor ko place identify garxa 

    console.log("Police position:", policeIndex);
    console.log("Chor position:", chorIndex);
    PoliceDecision();
});

// DECIDE BUTTON
decide.addEventListener("click", function() {
    decisionBox.style.display = "block"; /* if you police ho ra decide btn press garxa 
    balla select plaer ra submit btn visible hunxa */
});

// SUBMIT DECISION BUTTON
submit.addEventListener("click", function() {
    if (decisionMade === true) { /* check garxa if decision chai
    //  pahilai select bhaxa ki nai bhanni */
    return;
}
    let choice = Number(playerChoice.value);
    if (playerChoice.value === "") {
        alert("Please select a player!");
        return;
    }
    decisionMade = true;
    CalculateGold(choice);
    decisionBox.style.display = "none";
    decide.style.display = "none";
});

// TOTAL GOLD BUTTON
total.addEventListener("click", function() {
    goldLedger.style.display = "block";
    goldResults.innerHTML = "";
    let leaderboard = [];

    // Store player name and total gold

    for (let i = 0; i < 4; i++) {
        leaderboard.push({
            name: players[i],
            gold: gold[i]
        });
    }


    // Arrange players from highest gold to lowest

    leaderboard.sort(function(a, b) {

        return b.gold - a.gold;

    });

    // Display leaderboard

    for (let i = 0; i < 4; i++) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${leaderboard[i].name} (${roles[i]})</td>
            <td>${leaderboard[i].gold}</td>
        `;

        goldResults.appendChild(row);
    }

});