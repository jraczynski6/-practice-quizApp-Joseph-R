# -practice-quizApp-Joseph-R
Practice 2: Quiz App

Instructions

Create an interactive quiz application that uses event handlers to capture user
input, dynamically update the DOM, and provide feedback to the user. This activity
will help students practice managing events, dynamically manipulating the DOM,
and attaching/removing event listeners.

Tasks

1. HTML Setup:
Create a basic HTML structure with the following elements:
● The question text.
● Four buttons for answer choices.
● An element to display feedback after an answer is selected.
● A “Next Question” button to move onto the next question.

2. JavaScript Functionality:
● Display Question:
○ Use an array of question objects, each containing:
■ A question string.
■ An array of four answer choices.
■ The index of the correct answer.
● Handle Answer Selection:
○ Add click event listeners to the answer buttons.
○ When a button is clicked, check if the selected answer is correct and
update the feedback element accordingly.
○ Disable all answer buttons after a selection to prevent further clicks.
● Next Question:
○ Attach an event listener to the "Next Question" button.
○ When clicked, load the next question and re-enable the answer
buttons.


Ideas:
array of objects to store questions
event listener for clicking buttons
disable button after answer 



Steps:
1. Plan HTML
2. Create array of objects to store questions
3. create function to display questions and answers
4. create code to handle answer selection
5. create code for moving to next question
6. Style and edit