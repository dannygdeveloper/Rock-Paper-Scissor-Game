const optionImages = document.querySelectorAll(".option-image");
const container = document.querySelector(".container");
const resultText = document.querySelector(".result-text");
const userResult = document.querySelector(".user-result img");
const computerResult = document.querySelector(".computer-result img");

const computerSrcImages = [
  "images/rock.png",
  "images/paper.png",
  "images/scissor.png",
];

const winner = {
  RR: "DRAW",
  RP: "YOU LOST",
  RS: "YOU WON",
  PP: "DRAW",
  PR: "YOU WON",
  PS: "YOU LOST",
  SS: "DRAW",
  SR: "YOU LOST",
  SP: "YOU WON",
};

function handleOpitionClick(event) {
  const clickedImage = event.currentTarget;
  const userIndex = Array.from(optionImages).indexOf(clickedImage);

  container.classList.add("start")
  resultText.textContent = "shaking"

  userResult.src = computerResult.src = "images/rock.png"

    

  setTimeout(() => {
    container.classList.remove("start")

    userResult.src = computerSrcImages[userIndex]

    const randomNumber = Math.floor(Math.random() * computerSrcImages.length);
    computerResult.src = computerSrcImages[randomNumber]

    
    const userValue = ["R", "P", "S"][userIndex]
    const computerValue = ["R", "P", "S"][randomNumber]
    const userComputerResult = userValue + computerValue
    const finalResult = winner[userComputerResult]

    

    resultText.textContent = userResult === computerValue ? 'DRAW' : finalResult 
  }, 2000);
}

optionImages.forEach((img) => {
  img.addEventListener("click", handleOpitionClick);
});
