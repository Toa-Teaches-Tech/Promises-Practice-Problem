// Get references to buttons and output elements
const dogBtn = document.getElementById("dog-btn");
const adviceBtn = document.getElementById("advice-btn");
const jokeBtn = document.getElementById("joke-btn");

// Output elements
const dogImg = document.getElementById("dog-img");
const adviceOutput = document.getElementById("advice-output");
const jokeOutput = document.getElementById("joke-output");

// Random Dog
dogBtn.addEventListener("click", async () => {
  const res = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await res.json();
  dogImg.src = data.message;
});

// Random Advice
adviceBtn.addEventListener("click", async () => {
  const res = await fetch("https://api.adviceslip.com/advice");
  const data = await res.json();
  adviceOutput.textContent = data.slip.advice;
});

// Random Joke
jokeBtn.addEventListener("click", async () => {
  const res = await fetch(
    "https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single"
  );
  const data = await res.json();
  jokeOutput.textContent = data.joke;
});