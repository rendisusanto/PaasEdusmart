const quizDataByCategory = {
  "Umum": [
    {
      question: "Apa ibu kota Indonesia?",
      options: ["Jakarta", "Bandung", "Surabaya", "Medan"],
      answer: "Jakarta"
    },
    {
      question: "Siapa presiden pertama Indonesia?",
      options: ["Soekarno", "Soeharto", "Habibie", "Jokowi"],
      answer: "Soekarno"
    }
  ],
  "Sains": [
    {
      question: "Apa simbol kimia air?",
      options: ["H2O", "CO2", "NaCl", "O2"],
      answer: "H2O"
    },
    {
      question: "Planet terdekat dengan Matahari?",
      options: ["Merkurius", "Venus", "Bumi", "Mars"],
      answer: "Merkurius"
    }
  ],
  "Matematika": [
    {
      question: "Berapa hasil 7 x 8?",
      options: ["54", "56", "58", "60"],
      answer: "56"
    },
    {
      question: "Berapa akar kuadrat dari 81?",
      options: ["7", "8", "9", "10"],
      answer: "9"
    }
  ]
};

const dashboard = document.getElementById('dashboard');
const categoriesDiv = document.getElementById('categories');
const quizContainer = document.getElementById('quiz-container');
const quizTitle = document.getElementById('quiz-title');
const questionEl = document.getElementById('question');
const optionsList = document.getElementById('options-list');
const submitBtn = document.getElementById('submit-btn');
const backBtn = document.getElementById('back-btn');
const resultEl = document.getElementById('result');

let currentCategory = null;
let currentIndex = 0;
let score = 0;
let selectedOption = null;

function createCategoryButtons() {
  categoriesDiv.innerHTML = '';
  Object.keys(quizDataByCategory).forEach(cat => {
    const btn = document.createElement('button');
    btn.classList.add('category-btn');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      startQuiz(cat);
    });
    categoriesDiv.appendChild(btn);
  });
}

function startQuiz(category) {
  currentCategory = category;
  currentIndex = 0;
  score = 0;
  selectedOption = null;
  dashboard.classList.add('hidden');
  quizContainer.classList.remove('hidden');
  quizTitle.textContent = `Kategori: ${category}`;
  resultEl.innerHTML = '';
  loadQuestion();
}

function loadQuestion() {
  submitBtn.disabled = true;
  selectedOption = null;
  resultEl.innerHTML = '';

  const currentQ = quizDataByCategory[currentCategory][currentIndex];
  questionEl.textContent = `Soal ${currentIndex + 1}. ${currentQ.question}`;

  optionsList.innerHTML = '';
  currentQ.options.forEach(opt => {
    const li = document.createElement('li');
    li.innerHTML = `
      <label class="option-label">
        <input type="radio" name="option" value="${opt}" />
        ${opt}
      </label>
    `;
    optionsList.appendChild(li);
  });

  const radios = document.querySelectorAll('input[name="option"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      selectedOption = radio.value;
      submitBtn.disabled = false;
    });
  });
}

submitBtn.addEventListener('click', () => {
  if (selectedOption === null) return;

  const currentQ = quizDataByCategory[currentCategory][currentIndex];

  if (selectedOption === currentQ.answer) {
    score++;
  }

  currentIndex++;

  if (currentIndex < quizDataByCategory[currentCategory].length) {
    loadQuestion();
  } else {
    showResult();
  }
});

backBtn.addEventListener('click', () => {
  // Kembali ke dashboard
  quizContainer.classList.add('hidden');
  dashboard.classList.remove('hidden');
  questionEl.style.display = "block";
  optionsList.style.display = "block";
  submitBtn.style.display = "block";
  resultEl.innerHTML = '';
});

function showResult() {
  questionEl.style.display = "none";
  optionsList.style.display = "none";
  submitBtn.style.display = "none";

  resultEl.innerHTML = `
    <p>Anda mendapatkan skor <strong>${score}</strong> dari ${quizDataByCategory[currentCategory].length} soal.</p>
    <button id="restart-btn" class="category-btn" style="margin-top:20px; width: auto;">
      Ulangi Kuis
    </button>
  `;

  document.getElementById('restart-btn').addEventListener('click', () => {
    currentIndex = 0;
    score = 0;
    questionEl.style.display = "block";
    optionsList.style.display = "block";
    submitBtn.style.display = "block";
    loadQuestion();
    resultEl.innerHTML = '';
  });
}

// Inisialisasi tombol kategori saat halaman dimuat
createCategoryButtons();


// fungsi bantu fade out dan in elemen, return Promise supaya bisa await
function fadeOut(el) {
  return new Promise(resolve => {
    el.classList.add('fade-out');
    el.classList.remove('fade-in');
    el.addEventListener('animationend', () => {
      resolve();
    }, { once: true });
  });
}
function fadeIn(el) {
  return new Promise(resolve => {
    el.classList.remove('fade-out');
    el.classList.add('fade-in');
    el.addEventListener('animationend', () => {
      resolve();
    }, { once: true });
  });
}

async function loadQuestion() {
  submitBtn.disabled = true;
  selectedOption = null;
  resultEl.innerHTML = '';

  // Animasi fade out dulu
  await fadeOut(questionEl);
  await fadeOut(optionsList);

  const currentQ = quizDataByCategory[currentCategory][currentIndex];
  questionEl.textContent = `Soal ${currentIndex + 1}. ${currentQ.question}`;

  optionsList.innerHTML = '';
  currentQ.options.forEach(opt => {
    const li = document.createElement('li');
    li.innerHTML = `
      <label class="option-label">
        <input type="radio" name="option" value="${opt}" />
        ${opt}
      </label>
    `;
    optionsList.appendChild(li);
  });

  const radios = document.querySelectorAll('input[name="option"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      selectedOption = radio.value;
      submitBtn.disabled = false;
    });
  });

  // Animasi fade in soal dan opsi
  await fadeIn(questionEl);
  await fadeIn(optionsList);
}

submitBtn.addEventListener('click', async () => {
  if (selectedOption === null) return;

  submitBtn.disabled = true;

  const currentQ = quizDataByCategory[currentCategory][currentIndex];
  const labels = optionsList.querySelectorAll('.option-label');

  // Highlight jawaban benar dan salah
  labels.forEach(label => {
    const input = label.querySelector('input');
    if (input.value === currentQ.answer) {
      label.classList.add('correct');
    }
    if (input.checked && input.value !== currentQ.answer) {
      label.classList.add('incorrect');
    }
  });

  if (selectedOption === currentQ.answer) {
    score++;
  }

  // Delay agar user lihat highlight dulu (1.2 detik)
  await new Promise(r => setTimeout(r, 1200));

  currentIndex++;

  if (currentIndex < quizDataByCategory[currentCategory].length) {
    // Hapus highlight sebelum load soal baru
    labels.forEach(label => {
      label.classList.remove('correct', 'incorrect');
    });
    loadQuestion();
  } else {
    showResult();
  }
});
