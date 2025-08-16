// For the first dice
var randomnumber1 = Math.floor(Math.random() * 6) + 1;

var diceimage1 = "dice" + randomnumber1 + ".png";

var imagesrc1 = "./images/" + diceimage1;

var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src", imagesrc1);

// For the second dice
var randomnumber2 = Math.floor(Math.random() * 6) + 1;

var diceimage2 = "dice" + randomnumber2 + ".png";

var imagesrc2 = "./images/" + diceimage2;

var image2 = document.querySelectorAll("img")[1];

image2.setAttribute("src", imagesrc2);

// For the winner
var winner = document.querySelector("h1");
if (randomnumber1 > randomnumber2) {
  winner.innerHTML = "Player 1 Wins! 🚩";
}
else if (randomnumber1 < randomnumber2) {
    winner.innerHTML = "Player 2 Wins! 🚩";
}
else {
    winner.innerHTML = "Draw! 🤝";
}
