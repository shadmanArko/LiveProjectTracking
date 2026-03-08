// ============================================================
//  TASK TRACKER — DATA FILE
//  Edit this file to update the TV dashboard in real-time.
//  Refresh the browser after saving changes.
// ============================================================

const PROJECT = {
  name: "Starfallen Prince",
  version: "v0.0.4",
  deadline: "2026-03-11",        // YYYY-MM-DD format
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
      title: "Map Path Finding Issue",
      progress: 1,
      startedAt: "2026-03-08T11:00:00",
      estimatedHours: 16,
    },
    nextTasks: [
      { title: "Player look at mouse", estimatedHours: 8 },
      { title: "Help Anonno for MAP", estimatedHours: 8 },

    ],
  },
  {
    id: "life",
    name: "Life",
    role: "Senior Developer",
    avatar: "L",
    color: "#ff6b35",
    currentTask: {
      title: "Boss Position Blocking",
      progress: 30,
      startedAt: "2026-03-08T09:00:00",
      estimatedHours: 16,
    },
    nextTasks: [
      { title: "Animation Bug", estimatedHours: 32 },
    ],
  },
  {
    id: "erfan",
    name: "Erfan",
    role: "Junior Developer",
    avatar: "E",
    color: "#a855f7",
    currentTask: {
      title: "Blood Diamond Map",
      progress: 10,
      startedAt: "2026-03-08T11:00:00",
      estimatedHours: 40,
    },
    nextTasks: [
      { title: "Map Testing", estimatedHours: 8 },
    ],
  },
  {
    id: "rez",
    name: "Rezwan",
    role: "Junior Developer",
    avatar: "R",
    color: "#22c55e",
    currentTask: {
      title: "Settings Menu Fix",
      progress: 65,
      startedAt: "2026-03-08T14:00:00",
      estimatedHours: 16,
    },
    nextTasks: [
      { title: "Help Life with Animation Bug", estimatedHours: 30 },
    ],
  },

];
