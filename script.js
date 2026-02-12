let userInput1 = document.querySelector(".questionOne");
let userInput2 = document.querySelector(".questionTwo");
let submitButton = document.getElementById("submitButton");
let display = document.getElementById("display");
let heroImage = document.querySelector(".hero-img");




submitButton.addEventListener("click", function () {
  let answer1 = userInput1.value.toLowerCase();
  let answer2 = userInput2.value.toLowerCase();

  if (answer1 === "books" && answer2 === "problem solver") {
    display.innerHTML = "You're a Super Reader 📚✨";
    heroImage.src = "https://www.dvdplanetstore.pk/wp-content/uploads/2018/01/femMJQYFg23yz01IJhflStAKS0Z.jpg";
  } else if (answer1 === "books" && answer2 === "problem maker") {
    display.innerHTML = "You might not be a Super Reader 😬";
    heroImage.src = "https://i.ytimg.com/vi/XVdmifXR7OY/maxresdefault.jpg";
  } else if (answer1 === "movies" && answer2 === "problem solver") {
    display.innerHTML = "You might be a Super Reader 🤔📖";
    heroImage.src = "https://ih1.redbubble.net/image.4093045849.6072/raf,360x360,075,t,fafafa:ca443f4786.jpg";
  } else if (answer1 === "movies" && answer2 === "problem maker") {
    display.innerHTML = "You're not a Super Reader 😬";
    heroImage.src = "https://static.tvtropes.org/pmwiki/pub/images/the_eraser_super_why.png";
  } else {
    display.innerHTML = "You Have To Put the Right Answers🙂";
  }
});
