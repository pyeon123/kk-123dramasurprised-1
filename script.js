// 😲 Korean Phrase Quiz — Surprise and Disbelief
const quizzes = [
  {answer:"What the heck!?", korean:"뭐야!", roman:"mwo ya", explanation:"An exclamation of surprise, frustration, or confusion. Very informal."},
  {answer:"Really?", korean:"진짜?", roman:"jin jja", explanation:"A casual way to ask 'Is that real?' or 'Seriously?'"},
  {answer:"Is that true?", korean:"진짜야?", roman:"jin jja ya", explanation:"A slightly more direct question asking for confirmation of truth (informal)."},
  {answer:"No way! / Unbelievable!", korean:"말도 안 돼!", roman:"mal do an dwae", explanation:"Used to express shock or disbelief; literally 'It doesn't make sense.'"},
  {answer:"No way... (Skeptical)", korean:"설마…", roman:"seol ma", explanation:"Used when expressing skepticism or hoping something is not true."},
  {answer:"That can't be!", korean:"그럴 리가 없어!", roman:"geu reol ri ga eop seo", explanation:"A strong phrase expressing disbelief or denial."},
  {answer:"Oh my! / Darn it!", korean:"이런…", roman:"i reon", explanation:"A mild exclamation of frustration or disappointment."},
  {answer:"Awesome! / Wow!", korean:"대박!", roman:"dae bak", explanation:"A popular slang term expressing amazement or great success."},
  {answer:"What did you say?", korean:"뭐라고?", roman:"mwo ra go", explanation:"A casual, slightly impolite way to ask 'What?' or 'Say what?'"},
  {answer:"I can't believe it.", korean:"못 믿겠어", roman:"mot mit get seo", explanation:"A statement expressing difficulty in believing something."},
  {answer:"Oh my God! / Heavens!", korean:"세상에!", roman:"se sang e", explanation:"A common exclamation of surprise or wonder; literally 'In the world!'"},
  {answer:"Such a thing happened...", korean:"이런 일이…", roman:"i reon il i", explanation:"An expression of shock when an unexpected or bad thing occurs."},
  {answer:"What did you just say?", korean:"뭐라고 했어 지금?", roman:"mwo ra go haet seo ji geum", explanation:"A strong demand for repetition, often expressing disbelief."},
  {answer:"Wow... (Surprised/Shocked)", korean:"헐…", roman:"heol", explanation:"A common slang interjection expressing shock or amazement."},
  {answer:"It's not a joke! / It's amazing!", korean:"장난 아니야!", roman:"jang nan a ni ya", explanation:"Used to emphasize that something is very serious or impressive."},
  {answer:"I was surprised!", korean:"깜짝 놀랐어!", roman:"kkam jjak nol lat seo", explanation:"A direct way to say you were startled or surprised."},
  {answer:"It's hard to believe.", korean:"믿기 힘들어", roman:"mit gi him deul eo", explanation:"Used when something is hard to accept or believe."},
  {answer:"How could this happen?", korean:"어떻게 이럴 수가!", roman:"eo tteoh ge i reol su ga", explanation:"A rhetorical question expressing shock and confusion."},
  {answer:"What on earth is going on?", korean:"대체 무슨 일이야?", roman:"dae che mu seun il i ya", explanation:"Used to ask what's happening in a surprising situation."},
  {answer:"I never imagined that.", korean:"상상도 못 했어", roman:"sang sang do mot haet seo", explanation:"Used when something completely unexpected happens."}
];

// 🔀 shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const shuffledQuizzes = shuffle([...quizzes]);
let currentQuiz = 0;

function loadQuiz() {
  const quiz = shuffledQuizzes[currentQuiz];
  const q = document.getElementById("quiz-word");
  const o = document.getElementById("options");
  const r = document.getElementById("result");
  const n = document.getElementById("nextBtn");

  q.innerText = quiz.answer;
  o.innerHTML = "";
  r.innerHTML = "";
  n.style.display = "none";

  const others = shuffle(quizzes.filter(q => q.answer !== quiz.answer)).slice(0,2);
  const opts = shuffle([quiz, ...others]);

  opts.forEach(opt => {
    const row = document.createElement("div");
    row.className = "option-row";

    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.innerText = `${opt.korean} (${opt.roman})`;
    btn.onclick = () => checkAnswer(opt.answer, opt.korean, opt.roman, opt.explanation);

    const sb = document.createElement("button");
    sb.className = "sound-btn";
    sb.innerText = "🔊";
    sb.onclick = () => playSound(opt.korean);

    row.appendChild(btn);
    row.appendChild(sb);
    o.appendChild(row);
  });
}

function checkAnswer(selected, korean, roman, explanation) {
  const quiz = shuffledQuizzes[currentQuiz];
  const r = document.getElementById("result");

  if (selected === quiz.answer) {
    r.style.color = "green";
    let msg = `✅ Correct! ${korean} (${roman})`;
    if (explanation) msg += `<span class="explanation">${explanation}</span>`;
    r.innerHTML = msg;
    document.getElementById("nextBtn").style.display = "block";
  } else {
    r.style.color = "red";
    r.innerText = "❌ Wrong! Try again.";
  }
}

function nextQuiz() {
  currentQuiz++;
  if (currentQuiz >= shuffledQuizzes.length) {
    document.getElementById("quiz-word").innerText = "🎉 You completed all questions!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerText = "";
    document.getElementById("nextBtn").style.display = "none";
    return;
  }
  loadQuiz();
}

function playSound(text) {
  if (!("speechSynthesis" in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ko-KR";
  utter.rate = 0.7;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

loadQuiz();
