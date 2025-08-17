var score = 0;
setProperty("coin", "y", -10000);


onEvent("start_btn", "click", function() {
  startGame();
});

onEvent("replay_btn", "click", function() {
  startGame();
});

function startGame() {
  setProperty("bucket", "x", 95);
  setProperty("bucket", "y", 325);
  setProperty("coin", "x", randomNumber(30,290));
  setProperty("coin", "y", 0);
  setScreen("game");
  score = 0;
  setProperty("score", "text", "Score: " + score);
}

function playerControls() {
  var bucket_x = getProperty("bucket", "x");
  onBoardEvent(buttonL, "down", function() {
    bucket_x = bucket_x - 10;
    setProperty("bucket", "x", bucket_x);
    colorLeds[0].on();
    colorLeds[9].off();
  });
  onBoardEvent(buttonR, "down", function() {
    bucket_x = bucket_x + 10;
    setProperty("bucket", "x", bucket_x);
    colorLeds[9].on();
    colorLeds[0].off();
  });
}
function moveCoins() {
  var coin_y = getProperty("coin", "y");
  coin_y = coin_y + (score/3 + 3);
  setProperty("coin", "y", coin_y);
}
timedLoop(50, function() {
  playerControls();
  moveCoins();
  if (getProperty("coin", "y") >= 314) {
    checkWin();
  }
});
onBoardEvent(lightSensor, "change", function() {
  bgChange();
});

function bgChange(){
  lightSensor.setScale(0,255);
  setProperty("start", "background-color", rgb(0, (lightSensor.value/2), ((lightSensor.value/2)+128)));
  setProperty("game", "background-color", rgb(0, (lightSensor.value/2), ((lightSensor.value/2)+128)));
  setProperty("end", "background-color", rgb(0, (lightSensor.value/2), ((lightSensor.value/2)+128)));
  setProperty("description", "background-color", rgb(0, (lightSensor.value/2), ((lightSensor.value/2)+128)));
}
function resetCoins() {
  setProperty("coin", "y", -60);
  setProperty("coin", "x", randomNumber(30,290));
}
function checkWin() {
  if ((getProperty("coin", "x")+32.5) >= (getProperty("bucket", "x")) + 10 && (getProperty("coin", "x")) <= (getProperty("bucket", "x")) + 55) {
    resetCoins();
    score = score + 1;
    setProperty("score", "text", "Score: " + score);
    buzzer.frequency(100 + (score*10), 100);
  } else {
    setProperty("coin", "y", -10000);
    setProperty("coin", "x", -100);
    setScreen("end");
    setProperty("score_final", "text", score);
    
  }
}
