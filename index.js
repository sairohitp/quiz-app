const QUESTIONS = [
  { q: "What does HTML stand for?", a: ["HyperText Markup Language", "High Transfer Machine Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], c: 0 },
  { q: "Which CSS property changes the text color of an element?", a: ["font-color", "text-color", "color", "foreground"], c: 2 },
  { q: "Which keyword declares a block-scoped variable that cannot be reassigned in JavaScript?", a: ["var", "let", "const", "static"], c: 2 },
  { q: "Which HTML element links an external stylesheet?", a: ["<style>", "<link>", "<script>", "<css>"], c: 1 },
  { q: "What does typeof null return in JavaScript?", a: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], c: 2 },
  { q: "Which HTTP status code means Not Found?", a: ["200", "301", "404", "500"], c: 2 },
  { q: "Which CSS layout puts items in one row or column and distributes space between them?", a: ["Flexbox", "Float", "Table", "Inline-block"], c: 0 },
  { q: "Which method adds an item to the end of a JavaScript array?", a: ["shift()", "push()", "unshift()", "concat()"], c: 1 },
  { q: "Which attribute gives an image a text alternative for screen readers?", a: ["title", "src", "alt", "label"], c: 2 },
  { q: "What does === check in JavaScript?", a: ["Value only", "Type only", "Value and type", "Reference only"], c: 2 },
];

const $ = (id) => document.getElementById(id);
let index = 0;
let score = 0;

function show() {
  const item = QUESTIONS[index];
  $("progress").textContent = `Question ${index + 1} of ${QUESTIONS.length}`;
  $("question").textContent = item.q;
  $("result").hidden = true;
  $("next").hidden = true;
  $("answers").replaceChildren(...item.a.map((text, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.addEventListener("click", () => answer(i));
    return button;
  }));
  $("answers").firstChild.focus();
}

function answer(choice) {
  const item = QUESTIONS[index];
  const buttons = [...$("answers").children];
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === item.c) b.classList.add("right");
    else if (i === choice) b.classList.add("wrong");
  });
  if (choice === item.c) score++;
  $("next").textContent = index === QUESTIONS.length - 1 ? "See my score" : "Next question";
  $("next").hidden = false;
  $("next").focus();
}

function finish() {
  $("progress").textContent = "Finished";
  $("question").textContent = "Quiz complete";
  $("answers").replaceChildren();
  $("result").textContent = `You scored ${score} out of ${QUESTIONS.length}.`;
  $("result").hidden = false;
  $("next").textContent = "Play again";
  $("next").hidden = false;
}

$("next").addEventListener("click", () => {
  if (index === QUESTIONS.length) { index = 0; score = 0; show(); return; }
  index++;
  index < QUESTIONS.length ? show() : finish();
});

show();
