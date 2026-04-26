// ============================================================
//  TASK TRACKER — DATA FILE
//  Edit this file to update the TV dashboard in real-time.
//  Refresh the browser after saving changes.
// ============================================================

const PROJECT = {
  name: "Starfallen Prince",
  version: "v0.0.4",
  deadline: "2026-05-28",        // YYYY-MM-DD format
  workHoursPerDay: 7,            // working hours per day per developer
};

// ── DEVELOPERS ───────────────────────────────────────────────
// Each developer has:
//   id          : unique string
//   name        : display name
//   role        : job title shown under name
//   avatar      : initials (1–2 chars) shown as avatar
//   color       : accent color for this developer's card
//   currentTask : the task they are working on RIGHT NOW
//   nextTasks   : up to 5 upcoming tasks (shown in order)
//
// currentTask fields:
//   title       : task name
//   progress    : 0–100 (percent complete)
//   startedAt   : ISO datetime string when work started
//   estimatedHours : total hours this task should take
//
// nextTasks fields:
//   title           : task name
//   estimatedHours  : hours needed

const DEVELOPERS = [
  {
    id: "sam",
    name: "Samiul",
    role: "Senior Developer",
    avatar: "S",
    color: "#00d4ff",
    currentTask: {
      title: "Cutscene",
      progress: 25,
      startedAt: "2026-04-26T11:00:00",
      estimatedHours: 96,
    },
    nextTasks: [
      { title: "Visual Improvement", estimatedHours: 16 },

    ],
  },
  {
    id: "life",
    name: "Life",
    role: "Senior Developer",
    avatar: "L",
    color: "#ff6b35",
    currentTask: {
      title: "Status Effect",
      progress: 75,
      startedAt: "2026-04-26T11:00:00",
      estimatedHours: 8,
    },
    nextTasks: [
      { title: "Pominia Cutscene with Samiul", estimatedHours: 16 },
      { title: "Visual Improvement", estimatedHours: 96 }
    ],
  },
  {
    id: "arko",
    name: "Arko",
    role: "Software Engineer",
    avatar: "A",
    color: "#a855f7",
    currentTask: {
      title: "Cutscene Assistence Samiul",
      progress: 10,
      startedAt: "2026-04-26T11:00:00",
      estimatedHours: 16,
    },
    nextTasks: [
      { title: "Calude Integration with Unity", estimatedHours: 32 },
      { title: "Visual Improvement", estimatedHours: 64 }
    ],
  },

];
