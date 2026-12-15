function rollDice() {
    const numOfDice = parseInt(document.getElementById('numOfDice').value, 10);
    const diceResultsContainer = document.getElementById('diceResults');
    const diceImagesContainer = document.getElementById('diceImages');
    const diceResults = [];
    const diceImages = [];

    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        diceResults.push(roll);
        // Check that your folder name and image filenames match this path:
     diceImages.push(`<img src="diceImages/${roll}.png" alt="Dice showing ${roll}">`);
    }

    diceResultsContainer.textContent = `dice: ${diceResults.join(", ")}`;
    diceImagesContainer.innerHTML = diceImages.join("");
}