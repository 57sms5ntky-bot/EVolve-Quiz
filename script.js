const pokemon = {
  squirtle: {
    name: "Squirtle",
    archetype: "Everyday Explorer",
    car: "BYD ATTO 3 EVO",
    carImage: "assets/cars/atto-3.png",
    pokemonImage: "assets/pokemon/squirtle.png",
    description: "Practical, relaxed and suited to everyday drives.",
    carNote: "A confident companion for everyday journeys."
  },
  mudkip: {
    name: "Mudkip",
    archetype: "Versatile Adventurer",
    car: "BYD SEALION 7",
    carImage: "assets/cars/sealion-7.png",
    pokemonImage: "assets/pokemon/mudkip.png",
    description: "Flexible, adventurous and interested in technology.",
    carNote: "Made for a life that likes to keep its options open."
  },
  lapras: {
    name: "Lapras",
    archetype: "Family Cruiser",
    car: "BYD SEALION 8 DM-i",
    carImage: "assets/cars/sealion-8.png",
    pokemonImage: "assets/pokemon/lapras.png",
    description: "Values space, comfort and family journeys.",
    carNote: "A comfortable match for journeys together."
  }
};

const questions = [
  {
    id: "weekend",
    kicker: "YOUR LIFESTYLE",
    title: "Your free weekend looks like…",
    subtitle: "Pick the plan that sounds most like you.",
    options: [
      { title: "Keep it easy", detail: "Errands, then a chill evening.", scores: { squirtle: 1 } },
      { title: "Try somewhere new", detail: "Hunting down new makan spots, or a spontaneous adventure.", scores: { mudkip: 1 } },
      { title: "Make it a family day", detail: "A day out with the family.", scores: { lapras: 1 } }
    ]
  },
  {
    id: "passengers",
    kicker: "WHO'S ALONG FOR THE RIDE?",
    title: "Who is usually in your passenger seat?",
    subtitle: "Think about your usual journeys.",
    options: [
      { title: "Mostly just me", detail: "I usually ride solo.", scores: { squirtle: 1 } },
      { title: "My partner or friends, or a mix of people", detail: "A familiar co-pilot or a changing crew.", scores: { squirtle: 1, mudkip: 1 } },
      { title: "My family", detail: "There's usually a crew coming along.", scores: { lapras: 1 } }
    ]
  },
  {
    id: "priority",
    kicker: "YOUR TOP PRIORITY",
    title: "What matters most in your next car?",
    subtitle: "This answer counts double in your final match.",
    options: [
      { title: "Easy everyday driving", detail: "Easy everyday driving and parking.", scores: { squirtle: 2 } },
      { title: "Flexible and forward-thinking", detail: "Flexibility for different journeys, or design and technology.", scores: { mudkip: 2 } },
      { title: "Room to unwind", detail: "Space and comfort.", scores: { lapras: 2 } }
    ]
  },
  {
    id: "distance",
    kicker: "YOUR DRIVING ROUTINE",
    title: "How far do you drive in a typical week?",
    subtitle: "This helps personalise your result. It won't affect your match.",
    options: [
      { title: "Under 100 km", detail: "Mostly shorter weekly trips." },
      { title: "100–300 km", detail: "A mix of local and longer drives." },
      { title: "Over 300 km", detail: "I'm often out and about." }
    ]
  },
  {
    id: "experience",
    kicker: "YOUR IDEAL DRIVE",
    title: "What is your ideal car experience?",
    subtitle: "Choose the feeling you'd want every time you set off.",
    options: [
      { title: "Simple and comfortable", detail: "Simple, comfortable and fuss-free.", scores: { squirtle: 1 } },
      { title: "Stylish and versatile", detail: "Stylish, tech-savvy and versatile.", scores: { mudkip: 1 } },
      { title: "Room for everyone", detail: "Spacious, relaxing and family-friendly.", scores: { lapras: 1 } }
    ]
  },
  {
    id: "concern",
    kicker: "YOUR EV QUESTIONS",
    title: "What is your biggest concern about switching to an EV?",
    subtitle: "We'll include a helpful next step in your match.",
    options: [
      { title: "Charging convenience", detail: "Where and how easily I can charge." },
      { title: "Battery and range reliability", detail: "Confidence in the battery and range." },
      { title: "Affordability and maintenance", detail: "The cost of ownership over time." }
    ]
  },
  {
    id: "confidence",
    kicker: "A LITTLE MORE CONFIDENCE",
    title: "What would help you feel more confident about switching to an EV?",
    subtitle: "Choose what would be most useful to you right now.",
    options: [
      { title: "Experience the drive", detail: "A chance to experience how easy an EV is to drive." },
      { title: "Understand the technology", detail: "A clearer understanding of EV technology and performance." },
      { title: "Get the ownership details", detail: "More information about charging, battery reliability and long-term costs." }
    ]
  }
];

const guidance = {
  "Experience the drive": "Ask for a test drive and take time to get familiar with the quiet, smooth feel of an EV at your own pace.",
  "Understand the technology": "Ask for a guided walkthrough of the EV features and performance that matter most to your daily driving.",
  "Get the ownership details": "Talk through charging options, battery support and the ownership costs that apply to your driving routine."
};

const welcomeScreen = document.querySelector("#welcome-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const questionCount = document.querySelector("#question-count");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const progressValue = document.querySelector("#progress-value");
const questionKicker = document.querySelector("#question-kicker");
const questionTitle = document.querySelector("#question-title");
const questionSubtitle = document.querySelector("#question-subtitle");
const answerList = document.querySelector("#answer-list");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const nextLabel = document.querySelector("#next-label");

let currentQuestion = 0;
let answers = {};

function showScreen(activeScreen) {
  [welcomeScreen, quizScreen, resultScreen].forEach((screen) => {
    screen.hidden = screen !== activeScreen;
  });
  activeScreen.classList.remove("screen-enter");
  void activeScreen.offsetWidth;
  activeScreen.classList.add("screen-enter");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  currentQuestion = 0;
  answers = {};
  renderQuestion();
  showScreen(quizScreen);
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const selectedIndex = answers[question.id];
  const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);

  questionCount.innerHTML = `QUESTION ${currentQuestion + 1} <span>/ ${questions.length}</span>`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));
  progressFill.style.width = `${progress}%`;
  progressValue.textContent = `${progress}%`;
  questionKicker.innerHTML = `<span class="eyebrow-line"></span> ${question.kicker}`;
  questionTitle.textContent = question.title;
  questionSubtitle.textContent = question.subtitle;
  answerList.setAttribute("role", "group");
  answerList.setAttribute("aria-label", question.title);
  answerList.replaceChildren();

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-card";
    button.type = "button";
    button.setAttribute("aria-pressed", String(selectedIndex === index));
    button.classList.toggle("is-selected", selectedIndex === index);

    const mark = document.createElement("span");
    mark.className = "answer-mark";
    mark.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("span");
    copy.className = "answer-copy";
    const title = document.createElement("span");
    title.className = "answer-title";
    title.textContent = option.title;
    const detail = document.createElement("span");
    detail.className = "answer-detail";
    detail.textContent = option.detail;
    copy.append(title, detail);

    const radio = document.createElement("span");
    radio.className = "answer-radio";
    radio.setAttribute("aria-hidden", "true");
    button.append(mark, copy, radio);
    button.addEventListener("click", () => selectAnswer(index));
    answerList.append(button);
  });

  backButton.disabled = currentQuestion === 0;
  nextButton.disabled = selectedIndex === undefined;
  nextLabel.textContent = currentQuestion === questions.length - 1 ? "See my match" : "Next";
}

function selectAnswer(index) {
  answers[questions[currentQuestion].id] = index;
  renderQuestion();
  answerList.querySelectorAll(".answer-card")[index].focus({ preventScroll: true });
}

function goBack() {
  if (currentQuestion === 0) return;
  currentQuestion -= 1;
  renderQuestion();
}

function goNext() {
  if (answers[questions[currentQuestion].id] === undefined) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }
  showResult();
}

function getPokemonMatch() {
  const scores = { squirtle: 0, mudkip: 0, lapras: 0 };
  ["weekend", "passengers", "priority", "experience"].forEach((questionId) => {
    const option = questions.find((question) => question.id === questionId).options[answers[questionId]];
    Object.entries(option.scores).forEach(([match, points]) => {
      scores[match] += points;
    });
  });

  const priority = questions.find((question) => question.id === "priority").options[answers.priority];
  const priorityMatch = Object.keys(priority.scores)[0];
  const highScore = Math.max(...Object.values(scores));
  const tied = Object.keys(scores).filter((key) => scores[key] === highScore);
  return tied.includes(priorityMatch) ? priorityMatch : tied[0];
}

function showResult() {
  const match = pokemon[getPokemonMatch()];
  const weekend = questions[0].options[answers.weekend];
  const passenger = questions[1].options[answers.passengers];
  const experience = questions[4].options[answers.experience];
  const distance = questions[3].options[answers.distance];
  const concern = questions[5].options[answers.concern].title;
  const confidence = questions[6].options[answers.confidence].title;

  document.querySelector("#result-pokemon").src = match.pokemonImage;
  document.querySelector("#result-pokemon").alt = match.name;
  document.querySelector("#result-pokemon-name").textContent = match.name;
  document.querySelector("#result-title").textContent = match.archetype;
  document.querySelector("#result-description").textContent =
    `${match.description} For weekends, ${weekend.detail.toLowerCase()} With ${passenger.title.toLowerCase()} along, you prefer a ${experience.detail.toLowerCase()} drive. Usually ${distance.title.toLowerCase()} each week.`;
  document.querySelector("#result-car-name").textContent = match.car;
  document.querySelector("#result-car-note").textContent = match.carNote;
  document.querySelector("#result-car").src = match.carImage;
  document.querySelector("#result-car").alt = `${match.car} BYD car`;
  document.querySelector("#result-concern").textContent = `Your main EV concern: ${concern.toLowerCase()}.`;
  document.querySelector("#result-tip").textContent = guidance[confidence];
  showScreen(resultScreen);
}

document.querySelector("#start-button").addEventListener("click", startQuiz);
document.querySelector("#exit-button").addEventListener("click", () => showScreen(welcomeScreen));
document.querySelector("#back-button").addEventListener("click", goBack);
document.querySelector("#next-button").addEventListener("click", goNext);
document.querySelector("#restart-button").addEventListener("click", startQuiz);
document.querySelector("#restart-button-top").addEventListener("click", startQuiz);