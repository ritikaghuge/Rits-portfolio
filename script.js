// script.js

// Typing Effect

const typingText = [
  "Frontend Developer",
  "UI Designer",
  "Creative Thinker",
  "JavaScript Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === typingText.length){
    count = 0;
  }

  currentText = typingText[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if(letter.length === currentText.length){
    count++;
    index = 0;
    setTimeout(type,1500);
  }
  else{
    setTimeout(type,100);
  }

})();


// Form Validation + Local Storage

const form = document.getElementById("contactForm");
const feedbackContainer = document.getElementById("feedbackContainer");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // Validation

  if(name === ""){
    alert("Name cannot be empty");
    return;
  }

  if(!email.match(emailPattern)){
    alert("Enter valid email");
    return;
  }

  // Feedback Object

  const feedback = {
    name,
    email,
    message
  };

  // Local Storage

  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.push(feedback);

  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  // Success Message

  document.getElementById("successMessage").innerText =
  "Feedback submitted successfully!";

  form.reset();

  displayFeedbacks();

});


// Display Feedbacks

function displayFeedbacks(){

  const feedbacks =
  JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbackContainer.innerHTML = "";

  feedbacks.forEach(function(item){

    feedbackContainer.innerHTML += `

      <div class="feedback-card">

        <h3>${item.name}</h3>

        <p>${item.message}</p>

        <small>${item.email}</small>

      </div>

    `;

  });

}

displayFeedbacks();