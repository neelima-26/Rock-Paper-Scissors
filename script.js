let score = JSON.parse(localStorage.getItem('score'));

            if (score === null) {
                score = {
                    Wins: 0,
                    Losses: 0,
                    Ties: 0,
                };
            }

            updateScore();

            function playGame(pickMove) {
                const computerGuess = playerGame();
                let result = '';

                if (pickMove === 'Rock') {


                    if (computerGuess === 'Rock') {
                        result = 'Tie';
                    } else if (computerGuess === 'Paper') {
                        result = 'You Lose';
                    } else {
                        result = 'You Win';
                    }
                } else if (pickMove === 'Paper') {

                    if (computerGuess === 'Rock') {
                        result = 'You Win';
                    } else if (computerGuess === 'Paper') {
                        result = 'Tie';
                    } else {
                        result = 'You Lose';
                    }
                } else {

                    if (computerGuess === 'Rock') {
                        result = 'You Lose';
                    } else if (computerGuess === 'Paper') {
                        result = 'You Win';
                    } else {
                        result = 'Tie';
                    }
                }

                if (result === 'You Win') {
                    score.Wins += 1;
                } else if (result === 'You Lose') {
                    score.Losses += 1;
                } else {
                    score.Ties += 1;
                }

                localStorage.setItem('score', JSON.stringify(score));
                document.querySelector('.js-result').innerHTML = result;
                document.querySelector('.js-moves').innerHTML = `You <img  class="move-img" src="images/${pickMove}-emoji.png">
         <img class="move-img"src="images/${computerGuess}-emoji.png">computer `;
                updateScore();



                /*alert(`you picked ${pickMove}.computer picked ${computerGuess}.${result}
       Wins: ${score.Wins},Losses: ${score.Losses},Ties: ${score.Ties}`)*/

            }
            function updateScore() {
                document.querySelector(".js-score").innerHTML = `Wins: ${score.Wins},Losses: ${score.Losses},Ties: ${score.Ties}`;
            }
            function playerGame() {
                let randomNumber = Math.random();
                let computerGuess = '';
                if (randomNumber <= 1 / 3) {
                    computerGuess = 'Rock';
                } else if (randomNumber <= 2 / 3) {
                    computerGuess = 'Paper';
                } else {
                    computerGuess = 'Scissors';
                }

                return computerGuess;

            }