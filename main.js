// Create a Quiz Assignment by Rutvah

document.getElementById("submit-btn").addEventListener("click", markQuiz);

function markQuiz() {
  // Getting all of the answers and storing them into a variables
  let answer1 = document.getElementById("input1").value.toLowerCase();
  let answer2 = document.getElementById("input2").value.toLowerCase();
  let answer3 = document.getElementById("input3").value.toLowerCase();
  let answer4 = document.getElementById("input4").value.toLowerCase();

  let feedbackEl1 = document.getElementById("feedback1");
  let feedbackEl2 = document.getElementById("feedback2");
  let feedbackEl3 = document.getElementById("feedback3");
  let feedbackEl4 = document.getElementById("feedback4");

  let question1Mark = 0;
  let question2Mark = 0;
  let question3Mark = 0;
  let question4Mark = 0;

  // Process (Checking if answers are correct)
  if (answer1 == "venus") {
    feedbackEl1.innerHTML = "Correct!";
    feedbackEl1.style.color = "green";
    document.getElementById("input1").style.border = "5px solid green";
    question1Mark = 1;
  } else {
    feedbackEl1.innerHTML = "Incorrect!";
    feedbackEl1.style.color = "red";
    document.getElementById("input1").style.border = "5px solid red";
    question1Mark = 0;
  }

  if (answer2 == "pluto") {
    feedbackEl2.innerHTML = "Correct!";
    feedbackEl2.style.color = "green";
    document.getElementById("input2").style.border = "5px solid green";
    question2Mark = 1;
  } else {
    feedbackEl2.innerHTML = "Incorrect!";
    feedbackEl2.style.color = "red";
    document.getElementById("input2").style.border = "5px solid red";
    question2Mark = 0;
  }

  if (answer3 == "saturn") {
    feedbackEl3.innerHTML = "Correct!";
    feedbackEl3.style.color = "green";
    document.getElementById("input3").style.border = "5px solid green";
    question3Mark = 1;
  } else {
    feedbackEl3.innerHTML = "Incorrect!";
    feedbackEl3.style.color = "red";
    document.getElementById("input3").style.border = "5px solid red";
    question3Mark = 0;
  }

  if (answer4 == "phobos" || answer4 == "deimos") {
    feedbackEl4.innerHTML = "Correct!";
    feedbackEl4.style.color = "green";
    document.getElementById("input4").style.border = "5px solid green";
    question4Mark = 1;
  } else {
    feedbackEl4.innerHTML = "Incorrect!";
    feedbackEl4.style.color = "red";
    document.getElementById("input4").style.border = "5px solid red";
    question4Mark = 0;
  }

  // Adding up all the points
  let totalPoints =
    question1Mark + question2Mark + question3Mark + question4Mark;

  // Output score and feedback
  let testFeedback = document.getElementById("testFeedback");

  document.getElementById("totalMark").innerHTML = totalPoints;
  document.getElementById("percentMark").innerHTML = (totalPoints / 4) * 100;
  if (totalPoints == 4) {
    testFeedback.innerHTML = "Wow, flawless!";
  } else if (totalPoints == 3) {
    testFeedback.innerHTML = "Not bad!";
  } else if (totalPoints == 2) {
    testFeedback.innerHTML = "Decent, but keep trying.";
  } else if (totalPoints == 1) {
    testFeedback.innerHTML = "Everyone starts somewhere, give it another try.";
  } else if (totalPoints == 0) {
    testFeedback.innerHTML =
      "Don't worry. Try out the link below to learn more.";
  }
}
