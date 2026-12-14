
// ==========================================
// NEET 2027 PROGRESS TRACKER
// ==========================================

// COMPLETE SYLLABUS
const syllabus = {
  Physics: {
    "Class 11": [
      "Physical World",
      "Units and Measurements",
      "Motion in a Straight Line",
      "Motion in a Plane",
      "Laws of Motion",
      "Work, Energy and Power",
      "System of Particles and Rotational Motion",
      "Gravitation",
      "Mechanical Properties of Solids",
      "Mechanical Properties of Fluids",
      "Thermal Properties of Matter",
      "Thermodynamics",
      "Kinetic Theory",
      "Oscillations",
      "Waves"
    ],
    "Class 12": [
      "Electric Charges and Fields",
      "Electrostatic Potential and Capacitance",
      "Current Electricity",
      "Moving Charges and Magnetism",
      "Magnetism and Matter",
      "Electromagnetic Induction",
      "Alternating Current",
      "Electromagnetic Waves",
      "Ray Optics and Optical Instruments",
      "Wave Optics",
      "Dual Nature of Radiation and Matter",
      "Atoms",
      "Nuclei",
      "Semiconductor Electronics"
    ]
  },

  Chemistry: {
    "Class 11": [
      "Some Basic Concepts of Chemistry",
      "Structure of Atom",
      "Classification of Elements and Periodicity",
      "Chemical Bonding and Molecular Structure",
      "States of Matter",
      "Thermodynamics",
      "Equilibrium",
      "Redox Reactions",
      "Hydrogen",
      "The s-Block Elements",
      "The p-Block Elements",
      "Organic Chemistry: Basic Principles",
      "Hydrocarbons",
      "Environmental Chemistry"
    ],
    "Class 12": [
      "The Solid State",
      "Solutions",
      "Electrochemistry",
      "Chemical Kinetics",
      "Surface Chemistry",
      "The p-Block Elements",
      "The d- and f-Block Elements",
      "Coordination Compounds",
      "Haloalkanes and Haloarenes",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Amines",
      "Biomolecules",
      "Polymers",
      "Chemistry in Everyday Life"
    ]
  },

  Biology: {
    "Class 11": [
      "The Living World",
      "Biological Classification",
      "Plant Kingdom",
      "Animal Kingdom",
      "Morphology of Flowering Plants",
      "Anatomy of Flowering Plants",
      "Structural Organisation in Animals",
      "Cell: The Unit of Life",
      "Biomolecules",
      "Cell Cycle and Cell Division",
      "Photosynthesis in Higher Plants",
      "Respiration in Plants",
      "Plant Growth and Development",
      "Breathing and Exchange of Gases",
      "Body Fluids and Circulation",
      "Excretory Products and Their Elimination",
      "Locomotion and Movement",
      "Neural Control and Coordination",
      "Chemical Coordination and Integration"
    ],
    "Class 12": [
      "Sexual Reproduction in Flowering Plants",
      "Human Reproduction",
      "Reproductive Health",
      "Principles of Inheritance and Variation",
      "Molecular Basis of Inheritance",
      "Evolution",
      "Human Health and Disease",
      "Microbes in Human Welfare",
      "Biotechnology: Principles and Processes",
      "Biotechnology and Its Applications",
      "Organisms and Populations",
      "Ecosystem",
      "Biodiversity and Conservation"
    ]
  }
};

// ==========================================
// STORAGE
// ==========================================

const $ = id => document.getElementById(id);

const load = (key, defaultValue) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? defaultValue;
  } catch (error) {
    return defaultValue;
  }
};

const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

let completed = load("neet_completed", []);
let tasks = load("neet_tasks", []);
let tests = load("neet_tests", []);

let activeSubject = "Physics";
let activeGrade = "Class 11";

const chapterKey = (subject, grade, chapter) =>
  `${subject}|${grade}|${chapter}`;

const allChapters = Object.entries(syllabus).flatMap(
  ([subject, grades]) =>
    Object.entries(grades).flatMap(([grade, chapters]) =>
      chapters.map(chapter =>
        chapterKey(subject, grade, chapter)
      )
    )
);

const today = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// ==========================================
// INITIAL SETUP
// ==========================================

if ($("taskDate")) $("taskDate").value = today();
if ($("testDate")) $("testDate").value = today();

function bar(id, percentage) {
  const element = $(id);
  if (element) {
    element.style.width =
      Math.max(0, Math.min(100, percentage)) + "%";
  }
}

// ==========================================
// TAB NAVIGATION
// ==========================================

function showTab(tab) {
  document.querySelectorAll("main section").forEach(section => {
    section.classList.toggle("hidden", section.id !== tab);
  });

  document.querySelectorAll(".tabs button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.tab === tab
    );
  });

  if (tab === "home") renderHome();
  if (tab === "chapters") renderChapters();
  if (tab === "todo") renderTasks();
  if (tab === "tests") renderTests();
}

document.querySelectorAll(".tabs button").forEach(button => {
  button.addEventListener("click", () => {
    showTab(button.dataset.tab);
  });
});

// ==========================================
// HOME DASHBOARD
// ==========================================

function renderHome() {
  const total = allChapters.length;
  const done = completed.length;
  const percentage = Math.round(done / total * 100);

  $("overallPct").textContent = percentage + "%";
  $("doneCount").textContent = `${done} / ${total}`;
  bar("overallBar", percentage);

  $("subjectStats").innerHTML =
    Object.keys(syllabus).map(subject => {
      const subjectChapters = Object.entries(
        syllabus[subject]
      ).flatMap(([grade, chapters]) =>
        chapters.map(chapter =>
          chapterKey(subject, grade, chapter)
        )
      );

      const totalSubject = subjectChapters.length;

      const doneSubject = subjectChapters.filter(
        key => completed.includes(key)
      ).length;

      return `
        <div class="subjectstat">
          <div class="row between">
            <b>${subject}</b>
            <span>${doneSubject}/${totalSubject}</span>
          </div>
          <div class="progress">
            <i style="width:${
              doneSubject / totalSubject * 100
            }%"></i>
          </div>
        </div>
      `;
    }).join("");

  const todayTasks = tasks.filter(
    task => task.date === today()
  );

  const todayDone = todayTasks.filter(
    task => task.done
  ).length;

  $("todayTaskCount").textContent =
    `${todayDone} / ${todayTasks.length} completed`;

  bar(
    "todayBar",
    todayTasks.length
      ? todayDone / todayTasks.length * 100
      : 0
  );

  $("testCount").textContent = tests.length;
}

// ==========================================
// CHAPTER TRACKER
// ==========================================

function renderChapters() {
  $("subjectChips").innerHTML =
    Object.keys(syllabus).map(subject => `
      <button class="chip ${
        subject === activeSubject ? "selected" : ""
      }" data-subject="${subject}">
        ${subject}
      </button>
    `).join("");

  $("subjectChips").querySelectorAll("button").forEach(button => {
    button.onclick = () => {
      activeSubject = button.dataset.subject;
      renderChapters();
    };
  });

  document.querySelectorAll("[data-grade]").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.grade === activeGrade
    );

    button.onclick = () => {
      activeGrade = button.dataset.grade;
      renderChapters();
    };
  });

  const chapters = syllabus[activeSubject][activeGrade];

  const done = chapters.filter(chapter =>
    completed.includes(
      chapterKey(activeSubject, activeGrade, chapter)
    )
  ).length;

  const percentage = Math.round(
    done / chapters.length * 100
  );

  $("chapterProgress").textContent =
    `${done} / ${chapters.length} completed`;

  $("chapterPercent").textContent = percentage + "%";

  bar("chapterBar", percentage);

  $("chapterList").innerHTML = chapters.map(
    (chapter, index) => {
      const key = chapterKey(
        activeSubject,
        activeGrade,
        chapter
      );

      const isDone = completed.includes(key);

      return `
        <div class="chapter ${isDone ? "done" : ""}">
          <input
            type="checkbox"
            data-chapter="${encodeURIComponent(key)}"
            ${isDone ? "checked" : ""}
          >
          <label>${index + 1}. ${escapeHtml(chapter)}</label>
        </div>
      `;
    }
  ).join("");

  $("chapterList").querySelectorAll("input").forEach(input => {
    input.onchange = () => {
      const key = decodeURIComponent(input.dataset.chapter);

      completed = input.checked
        ? [...completed, key]
        : completed.filter(item => item !== key);

      save("neet_completed", completed);

      renderChapters();
      renderHome();
    };
  });
}

// ==========================================
// DAILY TO-DO LIST
// ==========================================

$("taskDate").addEventListener("change", renderTasks);

$("taskForm").addEventListener("submit", event => {
  event.preventDefault();

  const text = $("taskInput").value.trim();

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    date: $("taskDate").value,
    done: false
  });

  save("neet_tasks", tasks);

  $("taskInput").value = "";

  renderTasks();
  renderHome();
});

function renderTasks() {
  const date = $("taskDate").value;

  const items = tasks.filter(task =>
    task.date === date
  );

  const done = items.filter(task => task.done).length;

  const percentage = items.length
    ? Math.round(done / items.length * 100)
    : 0;

  $("taskProgress").textContent =
    `${done} / ${items.length} completed`;

  $("taskPct").textContent = percentage + "%";

  bar("taskBar", percentage);

  $("taskList").innerHTML = items.length
    ? items.map(task => `
        <div class="task ${task.done ? "done" : ""}">
          <input
            type="checkbox"
            data-id="${task.id}"
            ${task.done ? "checked" : ""}
          >

          <div class="grow taskname">
            ${escapeHtml(task.text)}
          </div>

          <button
            class="danger"
            data-delete="${task.id}"
          >
            Delete
          </button>
        </div>
      `).join("")
    : `
      <div class="empty">
        No tasks for this date yet.<br>
        Add your first study task above.
      </div>
    `;

  $("taskList").querySelectorAll(
    'input[type="checkbox"]'
  ).forEach(input => {
    input.onchange = () => {
      tasks = tasks.map(task =>
        task.id == input.dataset.id
          ? { ...task, done: input.checked }
          : task
      );

      save("neet_tasks", tasks);

      renderTasks();
      renderHome();
    };
  });

  $("taskList").querySelectorAll(
    "[data-delete]"
  ).forEach(button => {
    button.onclick = () => {
      tasks = tasks.filter(
        task => task.id != button.dataset.delete
      );

      save("neet_tasks", tasks);

      renderTasks();
      renderHome();
    };
  });
}

// ==========================================
// TEST SCORE TRACKER
// ==========================================

$("testForm").addEventListener("submit", event => {
  event.preventDefault();

  const score = Number($("testScore").value);

  if (score < 0 || score > 720) {
    alert("Enter a score from 0 to 720.");
    return;
  }

  const name = $("testName").value.trim();

  if (!name) {
    alert("Enter the test name.");
    return;
  }

  tests.push({
    id: Date.now(),
    name,
    score,
    date: $("testDate").value
  });

  save("neet_tests", tests);

  $("testName").value = "";
  $("testScore").value = "";

  renderTests();
  renderHome();
});

function renderTests() {
  $("testList").innerHTML = tests.length
    ? tests.map(test => `
        <div class="task">
          <div class="grow">
            <b>${escapeHtml(test.name)}</b>
            <div>${test.score} / 720</div>
            <small>${escapeHtml(test.date)}</small>
          </div>

          <button
            class="danger"
            data-delete-test="${test.id}"
          >
            Delete
          </button>
        </div>
      `).join("")
    : `
      <div class="empty">
        No tests added yet.
      </div>
    `;

  $("testList").querySelectorAll(
    "[data-delete-test]"
  ).forEach(button => {
    button.onclick = () => {
      tests = tests.filter(
        test => test.id != button.dataset.deleteTest
      );

      save("neet_tests", tests);

      renderTests();
      renderHome();
    };
  });
}

// ==========================================
// FIREBASE CONFIGURATION
// ==========================================

const neetFirebaseConfig = {
  apiKey: "AIzaSyD195z5U4V9aI5CAxlvXFz8h1swxlVL8S0",
  authDomain: "neet-2027-tracker-5853b.firebaseapp.com",
  projectId: "neet-2027-tracker-5853b",
  storageBucket: "neet-2027-tracker-5853b.firebasestorage.app",
  messagingSenderId: "131740784740",
  appId: "1:131740784740:web:7507653c73ff28d9876771"
};

let firebaseReady = false;

try {
  if (
    typeof firebase !== "undefined" &&
    firebase.apps
  ) {
    if (!firebase.apps.length) {
      firebase.initializeApp(neetFirebaseConfig);
    }

    firebaseReady = true;
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
}

// ==========================================
// PUSH NOTIFICATION SETUP
// ==========================================

const VAPID_KEY =
  "BMPDQxD_3euvi3WhZ-TBa89908qnzN7osQ4zIsShLvY8YoKXM6tsl0-Uu3GLTS-QkOUDGXts0d9xM_emhR0-kZU";

const notificationButton = document.createElement("button");

notificationButton.textContent = "Enable Study Reminders";
notificationButton.className = "primary";
notificationButton.style.margin = "12px";
notificationButton.style.padding = "12px";
notificationButton.style.width = "calc(100% - 24px)";

document.querySelector("main").appendChild(notificationButton);

notificationButton.addEventListener("click", async () => {
  try {
    if (!("Notification" in window)) {
      alert("Notifications are not supported by this browser.");
      return;
    }

    if (!("serviceWorker" in navigator)) {
      alert("Service workers are not supported.");
      return;
    }

    if (!firebaseReady || !firebase.messaging) {
      alert("Firebase is not ready. Check the Firebase SDK scripts in index.html.");
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      alert("Please allow notifications in browser settings.");
      return;
    }

    const registration = await navigator.serviceWorker.register("./sw.js");

    await navigator.serviceWorker.ready;

    const messaging = firebase.messaging();

    const token = await messaging.getToken({
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration
    });

    if (!token) {
      alert("Unable to register this device.");
      return;
    }

    localStorage.setItem("neet_fcm_token", token);

    notificationButton.textContent = "Reminders Enabled ✓";

    alert("Notifications enabled successfully!");

    console.log("NEET notification token:", token);

  } catch (error) {
    console.error("Notification setup error:", error);

    alert(
      "Notification setup failed: " + error.message
    );
  }
});

// ==========================================
// LOAD TRACKER
// ==========================================

renderHome();
renderChapters();
renderTasks();
renderTests();
