function compare() {
  const inputValue = document.getElementById("num").value;
  const messageTag = document.getElementById("message");
  const randomNum = guessRandomNum(1, 10);

  if (!checkValid(inputValue)) {
    return;
  }
  if (parseInt(inputValue) === randomNum) {
    messageTag.innerHTML = "You Guessed it right";
  } else {
    messageTag.innerHTML = "You Guessed it wrong";
  }
  messageTag.innerHTML += `<br> The random pick was ${randomNum}`;
}
function guessRandomNum(start, end) {
  const rnd = Math.floor(Math.random() * end) + start;
  return rnd;
}

function checkValid(num) {
  if (inputValue > 10) {
    messageTag.innerHTML = "I said a number from one to ten";
    return false;
  }
  if (inputValue == "") {
    messageTag.innerHTML = "Pls Enter a number";
    return false;
  }
  if (inputValue < 1) {
    messageTag.innerHTML = `The value you picked is less than 1<br>
                            It should be from one to ten`;
    return false;
  }
  return true;
}



// const RandomGuessingGame = {
//   start: 1,
//   end: 10,
//   compare() {
//     const inputValue = document.getElementById("num").value;
//     const messageTag = document.getElementById("message");
//     const randomNum = this.guessRandomNum(this.start, this.end);

//     if (!this.checkValid(inputValue, messageTag)) {
//       return;
//     }
//     if (parseInt(inputValue) === randomNum) {
//       messageTag.innerHTML = "You Guessed it right";
//     } else {
//       messageTag.innerHTML = "You Guessed it wrong";
//     }
//     messageTag.innerHTML += `<br> The random pick was ${randomNum}`;
//   },

//   guessRandomNum(start, end) {
//     return Math.floor(Math.random() * end) + start;
//   },

//   checkValid(num, messageTag) {
//     if (num > this.end) {
//       messageTag.innerHTML = `I said a number from ${this.start} to ${this.end}`;
//       return false;
//     }
//     if (num === "") {
//       messageTag.innerHTML = "Pls Enter a number";
//       return false;
//     }
//     if (num < this.start) {
//       messageTag.innerHTML = `The value you picked is less than ${this.start}<br>
//                               It should be from ${this.start} to ${this.end}`;
//       return false;
//     }
//     return true;
//   }
// };


