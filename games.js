var gamePattern = [];
var userClickedPattern =[];
var buttonColors = ["red","blue","green","yellow"];
var level = 0;
var started = false;

$(".btn").click(function handler(){
    var userChosenColor = $(this).attr("id");
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer(userClickedPattern.length-1);
})

$(document).keypress(function(){
    if(!started){
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
    }
})

function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        console.log("success");

        if (userClickedPattern.length === gamePattern.length){
            setTimeout(function () {
            nextSequence();
            }, 1000);
        }
    } 
    else {
        console.log("wrong");
        $("#level-title").text("Game Over! Press any key to restart the game")

        $("body").addClass("game-over");
        setTimeout(function(){
        $("body").removeClass("game-over");
        },200)

        var audio = new Audio("sounds/wrong.mp3");
        audio.play();
        startOver();
    }
}

function nextSequence(){

    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    var randomNumber = Math.floor(Math.random() * 4);

    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    var randomButton = "#" + randomChosenColor;

    $(randomButton).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);
}

function playSound(name){
    var randomSound = "sounds/" + name + ".mp3";
    var audio = new Audio(randomSound);
    audio.play();
}

function animatePress(currentColor) {
  $("#" + currentColor).addClass("pressed");
  setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}

function startOver(){
    level=0;
    gamePattern = [];
    started = false;
}