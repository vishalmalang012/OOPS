let questions = [
    { q: "What is Java?", options: ["Language", "Animal", "Car", "Food"], answer: 0 },
    { q: "Which keyword is used for class?", options: ["define", "class", "int", "void"], answer: 1 },
    { q: "Who developed Java?", options: ["Microsoft", "Apple", "Sun Microsystems", "Google"], answer: 2 },
    { q: "Which is not a data type?", options: ["int", "float", "string", "real"], answer: 3 },
    { q: "Which symbol is used for comments?", options: ["//", "**", "##", "@@"], answer: 0 },
    { q: "Which company owns Java now?", options: ["Google", "Oracle", "Microsoft", "IBM"], answer: 1 },
    { q: "Which method is main method?", options: ["start()", "run()", "main()", "init()"], answer: 2 },
    { q: "Java is ___ language?", options: ["Low level", "High level", "Machine", "Binary"], answer: 1 },
    { q: "Which keyword is used to inherit class?", options: ["this", "super", "extends", "implements"], answer: 2 },
    { q: "Which is correct file extension of Java?", options: [".js", ".java", ".py", ".cpp"], answer: 1 }
];

let current = 0;
let score = 0;

function login() {
    let user = document.getElementById("username").value.trim().toLowerCase();
    let pass = document.getElementById("password").value.trim();

    if (user === "admin" && pass === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("examBox").style.display = "block";
        loadQuestion();
    } else {
        alert("Invalid Login");
    }
}

function loadQuestion() {
    document.getElementById("progress").innerText =
        "Question " + (current + 1) + " of " + questions.length;

    let q = questions[current];
    document.getElementById("question").innerText = q.q;

    let optionsHTML = "";
    q.options.forEach((opt, index) => {
        optionsHTML += `
            <label>
                <input type="radio" name="option" value="${index}">
                ${opt}
            </label><br>
        `;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function nextQuestion() {
    let selected = document.querySelector('input[name="option"]:checked');

    if (!selected) {
        alert("Select an answer!");
        return;
    }

    if (parseInt(selected.value) === questions[current].answer) {
        score++;
    }

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("examBox").style.display = "none";
    document.getElementById("resultBox").style.display = "block";

    let percentage = (score / questions.length) * 100;
    let resultText = percentage >= 40 ? "PASS ✅" : "FAIL ❌";

    document.getElementById("score").innerHTML =
        "Marks: " + score + "/" + questions.length + "<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Result: " + resultText;
}