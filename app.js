document.addEventListener("DOMContentLoaded", ()=> {
    //Questions
    const questions = [
        {
            question: "What is 2 + 2?",
            choice: [2, 4, 6, 8],
            correctChoice: 1

        },
        {
            question: "What is 4 + 4?",
            choice: [4, 6, 8, 12],
            correctChoice: 2 
        },
        {
            question: "What is 8 + 8?",
            choice: [16, 24, 28, 38],
            correctChoice: 0 
        }
    ];

    let currentQuestionIndex = 0;
    let grade = 0;
    
    //DOM references
    const questionEl = document.getElementById("question");

    const answerBtn1 = document.getElementById("answer1");
    const answerBtn2 = document.getElementById("answer2");
    const answerBtn3 = document.getElementById("answer3");
    const answerBtn4 = document.getElementById("answer4");
    
    const feedback = document.getElementById("feedback");
    const nextQuestion = document.getElementById("next-question");
    
    //Display a question
    function displayQuestion(index) {
        // const currentQuestion = questions[index].question;
        // questionEl.textContent = currentQuestion;
        questionEl.textContent = questions[index].question;
        answerBtn1.textContent = questions[index].choice[0];
        answerBtn1.addEventListener("click",()=> {
            if (questions[index].correctChoice === 0) {
                feedback.textContent = "Correct";
                grade++;
            }else {
                feedback.textContent = "Incorrect";
            }
            answerBtn1.disabled = true;
            answerBtn2.disabled = true;
            answerBtn3.disabled = true;
            answerBtn4.disabled = true;
        });

        answerBtn2.textContent = questions[index].choice[1];
                answerBtn2.addEventListener("click",()=> {
            if (questions[index].correctChoice === 1) {
                feedback.textContent = "Correct";
                grade++;
            }else {
                feedback.textContent = "Incorrect";
            }
            answerBtn1.disabled = true;
            answerBtn2.disabled = true;
            answerBtn3.disabled = true;
            answerBtn4.disabled = true;
            
        });
        answerBtn3.textContent = questions[index].choice[2];
                answerBtn3.addEventListener("click",()=> {
            if (questions[index].correctChoice === 2) {
                feedback.textContent = "Correct";
                grade++;
            }else {
                feedback.textContent = "Incorrect";
            }
            answerBtn1.disabled = true;
            answerBtn2.disabled = true;
            answerBtn3.disabled = true;
            answerBtn4.disabled = true;
        });
        answerBtn4.textContent = questions[index].choice[3];
                answerBtn4.addEventListener("click",()=> {
            if (questions[index].correctChoice === 3) {
                feedback.textContent = "Correct";
                grade++;
            }else {
                feedback.textContent = "Incorrect";
            }
            answerBtn1.disabled = true;
            answerBtn2.disabled = true;
            answerBtn3.disabled = true;
            answerBtn4.disabled = true;
        });
    }

    nextQuestion.addEventListener("click", ()=> {
        if(currentQuestionIndex === questions.length) {
            feedback.textContent = `you got ${grade} out of ${questions.length}!`;
        } else {
            answerBtn1.disabled = false;
            answerBtn2.disabled = false;
            answerBtn3.disabled = false;
            answerBtn4.disabled = false;
        displayQuestion(currentQuestionIndex);
        currentQuestionIndex++;
        }
    })
nextQuestion.click();




});
