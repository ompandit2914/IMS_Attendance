// import React, { useState, useEffect, useContext, createContext } from "react";
// import {
//   LayoutGrid, Users, CalendarClock, AlertTriangle, Megaphone, LogOut,
//   ChevronRight, MessageCircle, Search, X, TrendingUp, Clock, GraduationCap,
//   BookOpen, Send, CheckCircle2, Circle, ArrowLeft, Radio, ClipboardCheck,
//   UserCog, Bell, CalendarPlus, BarChart3, ArrowLeftRight, Download
// } from "lucide-react";
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
//   ResponsiveContainer
// } from "recharts";

// /* ============================= BRAND ============================= */

// const IMS_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJsAAACUCAMAAACz6atrAAAAe1BMVEX///8kHiAAAAD6+vrW1ta1tbU3NzcjHyAlHSDz8/OhoaH29va6uboYERPp6env7+/j4+OGhoaWk5QfGRtZV1hgXV5GQ0TKysqrq6vd3d1SUlK/v79kZGRtbW1MTEzQ0NB3dnYqJScYFxcwLS4NBgh+fn4REBAQAAY9Pj3dP9kXAAAIL0lEQVR4nO2aeXuzKhPGCbhEXEGjqLjEJcn3/4TvgCZNl+e06XlMe66X+4+Uqok/hxmYAREyMjIyMjIyMjIyMjIyMjIyMjIyMjJ6prykqymfm0OWZbJn1C6s+KeZtCJ7zpwBv1I4Vg0tf5YrttgIKGcnaxgVddF1RW1T1md5qhAbO/opsohWE8ZuI7rEf32GxFbAHKDLZ+snyMoe46Hl6t4kKjvBe1nleXsAC9aWho2EPAJe7T2ZLJknfJoLQIgC1lxUD55DrUm1j9kslL9ZFPpc1s8k83mKRw6xGIssDc9hunujNJymweEWQSSowPGSp6EVBzxxcPOiP+Jw574FuwGCyQR0qJ1j134SmphwAx1WV8P0zmBvFJ4dGiOPD1j6n//wvxaZ8ZGCzeQ/mezeeI4gyMpxu/145zV4LJHH3HC33+8/Z9vvw3OWoHjG7tZwcYYbH1kO/gLWTdMJDM2noduWrVGOYx/DL/Tmi9wUMx8JPG4ZroThhiCKPwuBt2yuiysF52yWAhBU4zyGMN3v7jzN3d13rzrxYXfj3kcMz2QrtmhyE2TjdNFqERcG2qsd79vr6VsTS4IkDrZiY1gg65geF117Cx9zmNYH9e+EwxwmqfDO0dakSV1IUXIaN5pcO3wgXhvCPZRqZSD35AjlQ36Qn3Zp2uiZv5ZX4005K32wtzgMKdAV4HJ8G7YedxAHu5UtgFh1MbtmaHGPT7c5XQzp4mM337ed1J3g0S7OJildjCWKx/SOzZ3Y3fmseGnXIdgJ8zvP7zAcqMFwm8ys6mfptLtjC+V92L0KQYrd4XJ/IAG2MEMEt+jvxyppnMQ/hPds+M+JmZeFEDjLFwlZ2fauBYP3BtEQXSQqVQTe2NLjesq/+hBBXrSaJZh2ehYgImsbyDM120RhCNog07TAuWp8zzbJlTpz6HpRmTtssUs0jpo4cdUYMnIL2HbhjIotIrUAd+Ov2PAaCQyneC1ZJB6uzt66y+zp1byBsuGYKrbMS8b577PVuED95N6zrRY4hPtrR+WDezuKb3FLSq5H3116iaNL8/fZbLBNc959wJYB2zoX5TDE3Niyu293zuDud+kYxfkmbB2wfWS3P7BdJxAlAiOQYnPiTdg+8LdP2ELsBGVM1sBVbGG1jb91EwfbPdKn7ACTfNus2e4xBbaedKcN4lSPb5C6fZ3NRglrx2NxY9tsfCPSieIKJvgH2EDJdbqHPt1DxTDjLSZ7Ck9Mw4fs9vJgYC93H8JcivMN0CAPaVB0/B4bVGYDWNwGRLEFG9ytVJH6Zbb+pZQvVGUWtj6pNqq1Okj5/Ze89xXbdV54Nb6NvIt84pUBTGUwMA4b5r2kAYQ6DHOp1KbpRTfkmIInLc2j66b5ehSaeHepstY5TzoLZshzNokEpegEPSJwqtfZ0r076MbgqhF/WXxbyq6lqarDva7I9qoshKwFHm4bb1OikJbDKPBQUb+7ljURPNZhwzVMhnsC8fA43DlXw8hly7Vpr1JJG3900WGPZQQTMmRNW9X1Gq7Fs4eK8fyV9a2Fa78PU6ZKobT4/Pf/laIKV5FaJP+i6VS0OmAviiHIt7Saki+xA6NZnZ/Dz8nUuuXIfZRU+LLx6tsCxzHmMfLEBX9Kl2KXldCfI66etFReO3i0feQF7R6Mp0av+wUj0F4rnSaHQ03YZfAwT9sAidgJ52p53uJw3zBd1rpe2OBPiHHObKIW+jGWW0fBK3UV3FvtfvilkMdhAoWrVPvktrxTZwOo749i6xh4q6KZMD7YujCNasrmRmZVlcmmZzSwiD7KoGxun04GIp269fHA6jW1Jb7neWQh8Tsq1S5XW//ULi+pm3zZWgNbFZ2lVNSCy1EfbeiP7Z9qRYUKB7xsBELOEa7/OCwof6Az3yspKOvloQJ/O8hm5r8E60Xa3Tz/l1G91S/H+/+VZT9JxeMuIFznKRo32+P6Ef3qh9GjFcyP/3xVv2SzvmDvLoyszV4fYJXMpPxgN/YVxLgsNgT2u3d7aM/brV74AYTqg2U8i73619GXEP7ORPYBkrzt8nBSBVD0oYiojvV9lUdC4ZzF0Freb/MSdFFspGxVwhZZaoNIfQGOcb3kTFQq7qt5zCs99biJxo30J7TJ2vwe24nJ5AIpdc9RPdM5lpCLF4eaMUTYgfNWsfl0YIl3oHbWoa6dewVUY7WxGl+gkpkp8vvelgIVFaWO72VUyIjMog8Qo4x+xvFHNgxFy8pWWWBFW4KTgYEyq8h9FC8bHOQYqwsQHLJOnZ7uicAXQbwWzAJ3573a9YqgUEUJYqqS5lYFxvRz4P8uGxngxxXbzFFzqT0kJLJcYdcHu1eed9T+5h+jZFB55KWwDqvrEWJjStTbNIySvNbrqnrX0qt4XfMsctS7caPsvjVaabu5L2wxbXNfsTlFV3SeVMt845WtVHuPRLHpe+kPKsliNz/X5rVzdTzO7a7rSoiqE4dCzWXkG3Q3ttxGSFK1A9kmEH/+SY8NfIZLlj4FNi+Hkc66xN1qN5Vdck4qONoI1Ojotkb12o/fUG1W6N5WfeTf6VRyseHmwMadWjgczUXRk9q1CG3rgieJIyw6aLt5OEJ1ZVna3Re2eS5rGSGew1cpANAkCBCvupJ6pUM7WlssodTvS5t/q1ML4FKvBvq2KC3oBAFFE6kDD3XUhlOJsKNCVytEvbdY2gLsGa/+Ewtqq162qfoqigJRqFpbBKX6orCIVwuwOXz86tnxYf3qp4mtJ+kbEwPFT1LzcBeR5+lxuxkZGRkZGRkZGRkZGRkZGRkZGRkZGf2n9D9Ep5nutEzpYwAAAABJRU5ErkJggg==";

// /* ============================= PEOPLE ============================= */

// const ADMIN = { id: "admin", username: "admin", password: "admin123", name: "Tridal Upadhyay", role: "admin" };

// const OPERATIONS = [
//   { id: "o1", username: "meera.ops", password: "ims123", name: "Meera Solanki", role: "operations", title: "Operations Lead" },
//   { id: "o2", username: "kunal.ops", password: "ims123", name: "Kunal Rana", role: "operations", title: "Operations Executive" },
// ];

// const MENTORS = [
//   { id: "m1", name: "Digant Purani", username: "digant.purani", password: "ims123", subject: "DILR", phone: "9426565669", role: "mentor" },
//   { id: "m2", name: "Akshay Solanki", username: "akshay.solanki", password: "ims123", subject: "QA", phone: "919825011002", role: "mentor" },
//   { id: "m3", name: "Anoop Tiwari", username: "anoop.tiwari", password: "ims123", subject: "QA", phone: "919825011003", role: "mentor" },
//   { id: "m4", name: "Shruti Pisalkar", username: "shruti.pisalkar", password: "ims123", subject: "VARC", phone: "919825011004", role: "mentor" },
// ];

// const BATCHES = [
//   { id: "b1", name: "26CA06", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Fri, 7:00–9:00 AM", room: "Hall A", center: "Vadodara" },
//   { id: "b2", name: "26CA05", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Fri, 6:00–8:00 PM", room: "Hall B", center: "Vadodara" },
//   { id: "b3", name: "26CA02", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Sat–Sun, 10:00 AM–1:00 PM", room: "Hall C", center: "Vadodara" },
//   { id: "b4", name: "26CA03", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Wed–Fri, 4:00–6:00 PM", room: "Hall A", center: "Vadodara" },

//   { id: "b5", name: "CAT-25 Afternoon", subject: "QA", product: "CAT", mentorId: "m2", timing: "Mon–Fri, 1:00–3:00 PM", room: "Hall D", center: "Vadodara" },
//   { id: "b6", name: "GRE Batch", subject: "QA", product: "UG", mentorId: "m2", timing: "Tue–Thu, 7:00–9:00 PM", room: "Hall B", center: "Vadodara" },
//   { id: "b7", name: "Bank-PO Batch", subject: "QA", product: "UG", mentorId: "m2", timing: "Sat–Sun, 3:00–5:00 PM", room: "Hall C", center: "Vadodara" },
//   { id: "b8", name: "SSC Foundation", subject: "QA", product: "UG", mentorId: "m2", timing: "Mon–Fri, 8:00–9:30 AM", room: "Hall E", center: "Vadodara" },

//   { id: "b9", name: "CAT Foundation", subject: "VARC", product: "CAT", mentorId: "m3", timing: "Mon–Fri, 4:00–6:00 PM", room: "Hall A", center: "Vadodara" },
//   { id: "b10", name: "GMAT Batch", subject: "VARC", product: "CMAT", mentorId: "m3", timing: "Sat–Sun, 9:00–11:30 AM", room: "Hall D", center: "Vadodara" },
//   { id: "b11", name: "Olympiad Batch", subject: "VARC", product: "UG", mentorId: "m3", timing: "Wed, 5:00–7:00 PM", room: "Hall F", center: "Vadodara" },
//   { id: "b12", name: "NMAT Evening", subject: "VARC", product: "CMAT", mentorId: "m3", timing: "Mon–Fri, 6:30–8:30 PM", room: "Hall C", center: "Vadodara" },

//   { id: "b13", name: "CAT Verbal Batch", subject: "English", product: "CAT", mentorId: "m4", timing: "Mon–Fri, 9:00–10:30 AM", room: "Hall E", center: "Vadodara" },
//   { id: "b14", name: "GRE Verbal", subject: "English", product: "CLAT", mentorId: "m4", timing: "Tue–Thu, 5:00–7:00 PM", room: "Hall B", center: "Vadodara" },
//   { id: "b15", name: "IELTS Batch", subject: "English", product: "CLAT", mentorId: "m4", timing: "Sat–Sun, 11:00 AM–1:00 PM", room: "Hall F", center: "Vadodara" },
//   { id: "b16", name: "SSC English", subject: "English", product: "UG", mentorId: "m4", timing: "Mon–Fri, 3:00–4:00 PM", room: "Hall D", center: "Vadodara" },
// ];

// const TODAY_ISO = "2026-07-08";
// const DATE_LABELS = ["02 Jul", "03 Jul", "04 Jul", "05 Jul", "06 Jul", "07 Jul", "08 Jul"];

// const FIRST = ["Aarav","Isha","Kabir","Meera","Rohan","Diya","Vivaan","Ananya","Arjun","Sneha","Karan","Riya","Yash","Tanvi","Dev","Pooja","Nikhil","Simran","Aditya","Neha","Manav","Priyansh","Ira","Om","Kavya","Reyansh","Anika","Vihaan","Sanya","Dhruv","Mira","Aryan","Nisha","Parth","Juhi","Rishi","Vidhi","Harsh","Payal","Krish"];
// const LAST = ["Shah","Mehta","Desai","Joshi","Trivedi","Patel","Vora","Bhatt","Rana","Chauhan","Parekh","Thakkar","Gandhi","Modi","Sheth","Doshi","Panchal","Vaidya","Raval","Zaveri","Amin","Bavishi","Kapadia","Oza"];

// function seededRandom(seed) {
//   const x = Math.sin(seed) * 10000;
//   return x - Math.floor(x);
// }

// /* ============================= ATTENDANCE STATUS ============================= */

// const STATUS_META = {
//   P: { label: "Present", short: "P", bg: "bg-emerald-50", text: "text-emerald-700", solid: "bg-emerald-600", ring: "ring-emerald-200" },
//   AB: { label: "Absent", short: "AB", bg: "bg-rose-50", text: "text-rose-700", solid: "bg-rose-600", ring: "ring-rose-200" },
//   L: { label: "Leave", short: "L", bg: "bg-amber-50", text: "text-amber-700", solid: "bg-amber-500", ring: "ring-amber-200" },
// };

// function buildStudents() {
//   const students = [];
//   let sid = 1;
//   BATCHES.forEach((batch, bIdx) => {
//     const mentorName = MENTORS.find((m) => m.id === batch.mentorId).name;
//     for (let i = 0; i < 30; i++) {
//       const seed = bIdx * 97 + i * 13 + 5;
//       const name = `${FIRST[(sid * 3 + bIdx) % FIRST.length]} ${LAST[(sid * 7 + bIdx) % LAST.length]}`;

//       let attendanceProb, marksRange, forceAbsentTail = false;
//       if (i === 0) { attendanceProb = 0.97; marksRange = [88, 97]; }
//       else if (i === 1) { attendanceProb = 0.5; marksRange = [30, 42]; forceAbsentTail = true; }
//       else if (i === 2) { attendanceProb = 0.72; marksRange = [55, 65]; }
//       else if (i === 3) { attendanceProb = 0.55; marksRange = [70, 85]; }
//       else if (i === 4) { attendanceProb = 0.93; marksRange = [38, 44]; }
//       else { attendanceProb = 0.68 + seededRandom(seed + 3) * 0.3; marksRange = [45, 92]; }

//       const history = DATE_LABELS.map((date, d) => {
//         const r = seededRandom(seed + d * 2);
//         let status;
//         if (r < attendanceProb) status = "P";
//         else {
//           const r2 = seededRandom(seed + d * 2 + 1);
//           status = r2 < 0.25 ? "L" : "AB";
//         }
//         return { date, status, topic: null, conductedBy: mentorName, batchId: batch.id };
//       });
//       if (forceAbsentTail) {
//         history[4].status = "AB"; history[5].status = "AB"; history[6].status = "AB";
//       }

//       const marks = Math.round(marksRange[0] + seededRandom(seed + 19) * (marksRange[1] - marksRange[0]));

//       students.push({
//         id: `s${sid}`,
//         name,
//         rollNo: `IMS${1000 + sid}`,
//         phone: `98${(20000000 + sid * 137).toString().slice(0, 8)}`,
//         parentPhone: `97${(20000000 + sid * 211).toString().slice(0, 8)}`,
//         batchId: batch.id,
//         marks: Math.min(98, Math.max(28, marks)),
//         history,
//       });
//       sid++;
//     }
//   });
//   return students;
// }

// const INITIAL_SESSION_LOG = [
//   { id: "l1", batchId: "b3", date: "07 Jul", topic: "Mock Test 5 — Invigilation", conductedBy: "Akshay Solanki", P: 27, AB: 2, L: 1, total: 30 },
//   { id: "l2", batchId: "b9", date: "06 Jul", topic: "Substitute session — Doubt clearing", conductedBy: "Shruti Pisalkar", P: 24, AB: 4, L: 2, total: 30 },
//   { id: "l3", batchId: "b1", date: "08 Jul", topic: "Kinematics — Problem Sheet 4", conductedBy: "Digant Purani", P: 28, AB: 1, L: 1, total: 30 },
//   { id: "l4", batchId: "b13", date: "08 Jul", topic: "Reading Comprehension Drill", conductedBy: "Shruti Pisalkar", P: 29, AB: 0, L: 1, total: 30 },
// ];

// /* ============================= SCHEDULE (built by Operations) ============================= */

// const SUBJECT_TOPIC_POOL = {
//   DILR: [
//     { code: "DI 4.1", title: "Data Interpretation Misc Sets" },
//     { code: "LR 4.1", title: "Logical Reasoning Misc Sets" },
//     { code: "DI 4.2", title: "Caselets — The Chaos" },
//     { code: "LR 4.2", title: "Arrangements & Puzzles" },
//     { code: "DI 4.3", title: "Bar Graphs & Tables" },
//     { code: "LR 4.3", title: "Set Theory Maxima Minima" },
//   ],
//   QA: [
//     { code: "QA 4.6", title: "Number Systems" },
//     { code: "QA 4.7", title: "Algebra — The Foundation" },
//     { code: "QA 4.8", title: "Applications of P&C and Probability" },
//     { code: "QA 4.9", title: "Factorial & Base System" },
//     { code: "QA 5.0", title: "Geometry Foundations" },
//     { code: "QA 5.1", title: "Time Speed Distance" },
//   ],
//   VARC: [
//     { code: "VA 4.1", title: "Reading Comprehension — Traps of RC" },
//     { code: "VA 4.2", title: "Complex Questions / CAT-like RC" },
//     { code: "VA 3.3", title: "Odd Sentences" },
//     { code: "VA 4.3", title: "Para Jumbles" },
//     { code: "VA 4.4", title: "Critical Reasoning" },
//     { code: "VA 4.5", title: "Summary Questions" },
//   ],
//   English: [
//     { code: "EN 3.1", title: "Vocabulary Builder" },
//     { code: "EN 3.2", title: "Grammar Fundamentals" },
//     { code: "EN 3.3", title: "Reading Comprehension Drill" },
//     { code: "EN 3.4", title: "Sentence Correction" },
//     { code: "EN 3.5", title: "Speaking Practice" },
//     { code: "EN 3.6", title: "Essay Writing" },
//   ],
// };

// function isoFromDate(d) {
//   const y = d.getFullYear();
//   const m = String(d.getMonth() + 1).padStart(2, "0");
//   const day = String(d.getDate()).padStart(2, "0");
//   return `${y}-${m}-${day}`;
// }

// function buildScheduleEntries() {
//   const entries = [];
//   let sid = 1;
//   BATCHES.forEach((batch) => {
//     const pool = SUBJECT_TOPIC_POOL[batch.subject] || SUBJECT_TOPIC_POOL.QA;
//     for (let week = 0; week < 4; week++) {
//       [0, 2].forEach((dayOffset, di) => {
//         const base = new Date(2026, 6, 6);
//         base.setDate(base.getDate() + week * 7 + dayOffset);
//         const iso = isoFromDate(base);
//         const idx = (week * 2 + di) % pool.length;
//         const isExam = week === 1 && di === 1;
//         const isOnline = !isExam && (week + di) % 3 === 1;
//         entries.push({
//           id: `sch${sid}`,
//           batchId: batch.id,
//           mentorId: batch.mentorId,
//           date: iso,
//           time: isOnline ? "22:00" : di === 0 ? "16:00" : "18:00",
//           topicCode: isExam ? "BMT" : pool[idx].code,
//           topic: isExam ? `Mock Test ${week + 1} — Full Syllabus` : isOnline ? `${pool[idx].title} — ONLINE` : pool[idx].title,
//           type: isExam ? "exam" : isOnline ? "online" : "lecture",
//           createdBy: week % 2 === 0 ? "Meera Solanki" : "Kunal Rana",
//         });
//         sid++;
//       });
//     }
//   });
//   return entries;
// }

// const INITIAL_SCHEDULE_ENTRIES = buildScheduleEntries();

// const SESSIONS = {
//   m1: [
//     { student: "Rohan Vora", date: "9 Jul", time: "5:00 PM", purpose: "Attendance concern discussion" },
//     { student: "Diya Patel", date: "10 Jul", time: "3:30 PM", purpose: "Career guidance — CAT strategy" },
//   ],
//   m2: [{ student: "Karan Bhatt", date: "12 Jul", time: "11:00 AM", purpose: "Mock test performance review" }],
//   m3: [
//     { student: "Ira Shah", date: "9 Jul", time: "6:00 PM", purpose: "Weekly progress check-in" },
//     { student: "Om Trivedi", date: "11 Jul", time: "5:00 PM", purpose: "Attendance concern discussion" },
//   ],
//   m4: [{ student: "Sanya Modi", date: "10 Jul", time: "4:00 PM", purpose: "IELTS speaking mock feedback" }],
// };

// const TREND = [
//   { day: "Mon", attendance: 88 }, { day: "Tue", attendance: 85 }, { day: "Wed", attendance: 81 },
//   { day: "Thu", attendance: 77 }, { day: "Fri", attendance: 84 }, { day: "Sat", attendance: 89 }, { day: "Sun", attendance: 91 },
// ];

// const MONTHLY_TREND = [
//   { label: "Jan", pct: 82 }, { label: "Feb", pct: 85 }, { label: "Mar", pct: 79 }, { label: "Apr", pct: 88 },
//   { label: "May", pct: 84 }, { label: "Jun", pct: 87 }, { label: "Jul", pct: 83 },
// ];
// const QUARTERLY_TREND = [
//   { label: "Q1 2026", pct: 82 }, { label: "Q2 2026", pct: 86 }, { label: "Q3 2026 (partial)", pct: 84 },
// ];
// const YEARLY_TREND = [
//   { label: "2024", pct: 80 }, { label: "2025", pct: 84 }, { label: "2026 (YTD)", pct: 85 },
// ];

// /* ============================= PURE HELPERS ============================= */

// function computeAttendance(history) {
//   if (!history.length) return 0;
//   return Math.round((history.filter((h) => h.status === "P").length / history.length) * 100);
// }
// function consecutiveAbsences(history) {
//   let run = 0;
//   for (let i = history.length - 1; i >= 0; i--) { if (history[i].status === "AB") run++; else break; }
//   return run;
// }
// function riskInfo(student) {
//   const pct = computeAttendance(student.history);
//   const reasons = [];
//   if (pct < 75) reasons.push("Low attendance");
//   if (student.marks < 45) reasons.push("Low test performance");
//   const consec = consecutiveAbsences(student.history);
//   if (consec >= 3) reasons.push(`${consec} consecutive absences`);
//   const level = reasons.length === 0 ? "safe" : reasons.length === 1 ? "watch" : "critical";
//   return { level, reasons, pct };
// }
// function riskColor(level) {
//   if (level === "critical") return { bg: "bg-rose-50", text: "text-rose-700", ring: "ring-rose-200", dot: "bg-rose-500" };
//   if (level === "watch") return { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-200", dot: "bg-amber-500" };
//   return { bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200", dot: "bg-emerald-500" };
// }
// function waLink(phone, message) { return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`; }
// function studentsInBatch(students, batchId) { return students.filter((s) => s.batchId === batchId); }
// function avgAttendanceOfBatch(students, batchId) {
//   const arr = studentsInBatch(students, batchId);
//   if (!arr.length) return 0;
//   return Math.round(arr.reduce((a, s) => a + computeAttendance(s.history), 0) / arr.length);
// }
// function mentorOf(batchId) { return MENTORS.find((m) => m.id === BATCHES.find((b) => b.id === batchId)?.mentorId); }
// function batchOf(id) { return BATCHES.find((b) => b.id === id); }
// function computeReport(students, dateLabel, dimension) {
//   const groups = {};
//   students.forEach((s) => {
//     const entry = s.history.find((h) => h.date === dateLabel);
//     if (!entry) return;
//     let key;
//     if (dimension === "faculty") key = entry.conductedBy || mentorOf(entry.batchId)?.name || "Unknown";
//     else if (dimension === "mentor") key = mentorOf(entry.batchId)?.name || "Unknown";
//     else if (dimension === "batch") key = batchOf(entry.batchId)?.name || "Unknown";
//     else if (dimension === "product") key = batchOf(entry.batchId)?.product || "Unknown";
//     else if (dimension === "subject") key = batchOf(entry.batchId)?.subject || "Unknown";
//     if (!groups[key]) groups[key] = { key, P: 0, AB: 0, L: 0, total: 0 };
//     groups[key][entry.status] = (groups[key][entry.status] || 0) + 1;
//     groups[key].total++;
//   });
//   return Object.values(groups)
//     .map((g) => ({ ...g, pct: g.total ? Math.round((g.P / g.total) * 100) : 0 }))
//     .sort((a, b) => b.pct - a.pct);
// }
// function formatDateLabel(isoDate) {
//   const d = new Date(isoDate + "T00:00:00");
//   const day = String(d.getDate()).padStart(2, "0");
//   const month = d.toLocaleString("en-US", { month: "short" });
//   return `${day} ${month}`;
// }
// function formatFullDate(isoDate) {
//   const d = new Date(isoDate + "T00:00:00");
//   return d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
// }
// function to12Hour(time24) {
//   const [h, m] = time24.split(":").map(Number);
//   const period = h >= 12 ? "PM" : "AM";
//   const hour = h % 12 === 0 ? 12 : h % 12;
//   return `${hour}:${String(m).padStart(2, "0")} ${period}`;
// }
// function fileSafe(str) {
//   return String(str).replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "");
// }
// async function exportElementAsImage(elementId, filename) {
//   const el = document.getElementById(elementId);
//   if (!el) return;
//   const canvas = await html2canvas(el, { backgroundColor: "#ffffff", scale: 2 });
//   const link = document.createElement("a");
//   link.download = filename;
//   link.href = canvas.toDataURL("image/png");
//   link.click();
// }
// async function exportElementAsPDF(elementId, filename) {
//   const el = document.getElementById(elementId);
//   if (!el) return;
//   const canvas = await html2canvas(el, { backgroundColor: "#ffffff", scale: 2 });
//   const imgData = canvas.toDataURL("image/png");
//   const pdf = new jsPDF({ orientation: canvas.width > canvas.height ? "landscape" : "portrait", unit: "px", format: [canvas.width, canvas.height] });
//   pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
//   pdf.save(filename);
// }

// function ExportButton({ onExport, label, variant = "light" }) {
//   const [busy, setBusy] = useState(false);
//   async function handleClick() {
//     setBusy(true);
//     try { await onExport(); } finally { setBusy(false); }
//   }
//   const styles = variant === "dark"
//     ? "bg-white/10 text-white hover:bg-white/20 border border-white/20"
//     : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200";
//   return (
//     <button onClick={handleClick} disabled={busy} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-60 ${styles}`}>
//       <Download size={13} /> {busy ? "Exporting…" : label}
//     </button>
//   );
// }

// const autoGrid = { display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" };

// /* ============================= DATA CONTEXT ============================= */

// const DataContext = createContext(null);
// function useData() { return useContext(DataContext); }

// function DataProvider({ children }) {
//   const [students, setStudents] = useState(buildStudents);
//   const [sessionLog, setSessionLog] = useState(INITIAL_SESSION_LOG);
//   const [scheduleEntries, setScheduleEntries] = useState(INITIAL_SCHEDULE_ENTRIES);
//   const [batchLog, setBatchLog] = useState([]);

//   function recordAttendance(batchId, dateLabel, topic, statusMap, conductedBy) {
//     setStudents((prev) => prev.map((s) => {
//       if (s.batchId !== batchId) return s;
//       const newEntry = { date: dateLabel, status: statusMap[s.id] || "P", topic, conductedBy, batchId };
//       const existingIdx = s.history.findIndex((h) => h.date === dateLabel && h.batchId === batchId);
//       const history = existingIdx >= 0
//         ? s.history.map((h, i) => (i === existingIdx ? newEntry : h))
//         : [...s.history, newEntry];
//       return { ...s, history };
//     }));
//     const counts = { P: 0, AB: 0, L: 0 };
//     Object.values(statusMap).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
//     const total = Object.keys(statusMap).length;
//     setSessionLog((prev) => [{ id: `log${Date.now()}`, batchId, date: dateLabel, topic, conductedBy, P: counts.P, AB: counts.AB, L: counts.L, total }, ...prev]);
//   }

//   function addScheduleEntry(entry) {
//     setScheduleEntries((prev) => [{ ...entry, id: `sch${Date.now()}` }, ...prev]);
//   }

//   function transferStudentBatch(student, newBatchId, changedBy, reason) {
//     const fromBatchId = student.batchId;
//     setStudents((prev) => prev.map((s) => (s.id === student.id ? { ...s, batchId: newBatchId } : s)));
//     setBatchLog((prev) => [{ id: `bl${Date.now()}`, studentId: student.id, studentName: student.name, fromBatchId, toBatchId: newBatchId, changedBy, date: formatDateLabel(TODAY_ISO), reason }, ...prev]);
//   }

//   return (
//     <DataContext.Provider value={{ students, batches: BATCHES, mentors: MENTORS, operations: OPERATIONS, sessionLog, scheduleEntries, batchLog, recordAttendance, addScheduleEntry, transferStudentBatch }}>
//       {children}
//     </DataContext.Provider>
//   );
// }

// /* ============================= UI ATOMS ============================= */

// function IMSLogo({ height = 40 }) {
//   return <img src={IMS_LOGO} alt="IMS" style={{ height, width: "auto" }} className="object-contain" />;
// }

// function RiskGauge({ percent, size = 76 }) {
//   const radius = (size - 10) / 2;
//   const circumference = Math.PI * radius;
//   const clamped = Math.max(0, Math.min(100, percent));
//   const offset = circumference - (clamped / 100) * circumference;
//   const color = clamped >= 85 ? "#059669" : clamped >= 75 ? "#f59e0b" : "#e11d48";
//   return (
//     <div className="relative" style={{ width: size, height: size / 2 + 12 }}>
//       <svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
//         <path d={`M 5 ${size / 2 + 5} A ${radius} ${radius} 0 0 1 ${size - 5} ${size / 2 + 5}`} fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
//         <path d={`M 5 ${size / 2 + 5} A ${radius} ${radius} 0 0 1 ${size - 5} ${size / 2 + 5}`} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 0.6s ease" }} />
//       </svg>
//       <div className="absolute inset-0 flex flex-col items-center justify-end pb-0.5">
//         <span className="font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: size * 0.19 }}>{clamped}%</span>
//       </div>
//     </div>
//   );
// }

// function StatCard({ label, value, icon: Icon, tone = "indigo", sub }) {
//   const tones = { indigo: "bg-indigo-50 text-indigo-700", emerald: "bg-emerald-50 text-emerald-700", rose: "bg-rose-50 text-rose-700", amber: "bg-amber-50 text-amber-700", slate: "bg-slate-100 text-slate-700" };
//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start justify-between shadow-sm">
//       <div>
//         <p className="text-xs font-medium text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{label}</p>
//         <p className="text-4xl font-bold text-slate-900 mt-2.5" style={{ fontFamily: "'Sora', sans-serif" }}>{value}</p>
//         {sub && <p className="text-xs text-slate-400 mt-1.5">{sub}</p>}
//       </div>
//       <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tones[tone]}`}><Icon size={22} /></div>
//     </div>
//   );
// }

// function Badge({ level }) {
//   const c = riskColor(level);
//   const label = level === "critical" ? "Critical" : level === "watch" ? "Watch" : "On track";
//   return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text} ring-1 ${c.ring}`}><span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />{label}</span>;
// }

// function StatusChip({ status, size = "sm" }) {
//   const meta = STATUS_META[status] || STATUS_META.AB;
//   const dim = size === "sm" ? "w-8 h-8 text-[11px]" : "w-10 h-10 text-xs";
//   return <span className={`inline-flex items-center justify-center rounded-lg font-bold ${meta.bg} ${meta.text} ${dim}`}>{meta.short}</span>;
// }

// function WhatsAppButton({ phone, message, label = "Notify parent", compact = false }) {
//   return (
//     <a href={waLink(phone, message)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
//       className={`inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors ${compact ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-sm"}`}>
//       <MessageCircle size={compact ? 13 : 15} />{label}
//     </a>
//   );
// }

// function Toast({ message, onClose }) {
//   if (!message) return null;
//   return (
//     <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm">
//       <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
//       <p className="text-sm">{message}</p>
//       <button onClick={onClose}><X size={15} className="text-slate-400 hover:text-white" /></button>
//     </div>
//   );
// }

// function NotificationBell({ user }) {
//   const { scheduleEntries } = useData();
//   const [open, setOpen] = useState(false);
//   const todays = scheduleEntries.filter((e) => e.date === TODAY_ISO && e.mentorId === user.id).sort((a, b) => a.time.localeCompare(b.time));

//   return (
//     <>
//       <button onClick={() => setOpen((o) => !o)} className="relative p-2 rounded-lg hover:bg-slate-800 text-slate-300">
//         <Bell size={18} />
//         {todays.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">{todays.length}</span>}
//       </button>
//       {open && (
//         <div className="absolute inset-x-6 top-24 z-50 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4">
//           <div className="flex items-center justify-between mb-3">
//             <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today's classes</p>
//             <button onClick={() => setOpen(false)}><X size={14} className="text-slate-400" /></button>
//           </div>
//           {todays.length === 0 && <p className="text-sm text-slate-400">No classes scheduled for you today.</p>}
//           <div className="space-y-2 max-h-72 overflow-y-auto">
//             {todays.map((e) => (
//               <div key={e.id} className="rounded-xl bg-slate-50 p-3">
//                 <div className="flex items-center justify-between">
//                   <p className="text-sm font-medium text-slate-800">{batchOf(e.batchId)?.name}</p>
//                   <span className="text-xs font-medium text-indigo-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{to12Hour(e.time)}</span>
//                 </div>
//                 <p className="text-xs text-slate-500 mt-0.5">{e.topic}</p>
//                 <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-2"><Bell size={9} /> Reminder sent 1 hr before</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// /* ============================= SCHEDULE SHEET (matches the ops spreadsheet format) ============================= */

// function ScheduleSheetTable({ entries, showBatchColumn = false }) {
//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full text-sm">
//         <thead>
//           <tr className="bg-slate-900 text-white text-left">
//             <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</th>
//             {showBatchColumn && <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</th>}
//             <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Time</th>
//             <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic Code</th>
//             <th className="px-4 py-3 text-xs font-semibold uppercase">Lecture</th>
//             <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {entries.map((e) => {
//             const rowBg = e.type === "online" ? "bg-sky-50" : e.type === "exam" ? "bg-amber-100" : "bg-white";
//             return (
//               <tr key={e.id} className={`${rowBg} border-b border-slate-100`}>
//                 <td className="px-4 py-2.5 font-medium text-slate-700 whitespace-nowrap">{formatFullDate(e.date)}</td>
//                 {showBatchColumn && <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">{batchOf(e.batchId)?.name}</td>}
//                 <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{to12Hour(e.time)}</td>
//                 <td className="px-4 py-2.5 text-slate-600 font-medium whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{e.topicCode || "—"}</td>
//                 <td className="px-4 py-2.5 text-slate-800">{e.topic}</td>
//                 <td className="px-4 py-2.5 whitespace-nowrap">
//                   {e.date === TODAY_ISO ? (
//                     <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full"><Bell size={9} /> Reminder sent</span>
//                   ) : e.date < TODAY_ISO ? (
//                     <span className="inline-block text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Completed</span>
//                   ) : (
//                     <span className="inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Scheduled</span>
//                   )}
//                 </td>
//               </tr>
//             );
//           })}
//           {!entries.length && <tr><td colSpan={showBatchColumn ? 6 : 5} className="px-4 py-8 text-center text-sm text-slate-400">No sessions scheduled.</td></tr>}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// function BatchScheduleSheet({ batch, entries }) {
//   if (!batch) return null;
//   const sorted = entries.filter((e) => e.batchId === batch.id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
//   const mentor = mentorOf(batch.id);
//   const elementId = `schedule-sheet-${batch.id}`;
//   return (
//     <div id={elementId} className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
//       <div className="px-6 py-4 flex items-center justify-between gap-3 text-white" style={{ background: "linear-gradient(90deg, #ea580c, #f59e0b)" }}>
//         <div className="flex items-center gap-3 min-w-0">
//           <div className="bg-white rounded-lg p-1.5 shrink-0"><IMSLogo height={26} /></div>
//           <div className="min-w-0">
//             <p className="font-bold" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat</p>
//             <p className="text-xs text-orange-50">Portal: myimsv3.imsindia.com</p>
//           </div>
//         </div>
//         <div data-html2canvas-ignore="true">
//           <ExportButton variant="dark" label="Export as Image" onExport={() => exportElementAsImage(elementId, `Schedule_${fileSafe(batch.name)}.png`)} />
//         </div>
//       </div>
//       <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50">
//         <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.name}</p></div>
//         <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Center</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.center}</p></div>
//         <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Mentor</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{mentor?.name}</p></div>
//         <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Timing</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.timing}</p></div>
//       </div>
//       <ScheduleSheetTable entries={sorted} />
//     </div>
//   );
// }

// /* ============================= LOGIN ============================= */

// function LoginScreen({ onLogin }) {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   function tryLogin(u, p) {
//     if (u === ADMIN.username && p === ADMIN.password) return onLogin(ADMIN);
//     const op = OPERATIONS.find((o) => o.username === u && o.password === p);
//     if (op) return onLogin(op);
//     const mentor = MENTORS.find((m) => m.username === u && m.password === p);
//     if (mentor) return onLogin(mentor);
//     setError("Invalid username or password.");
//   }

//   return (
//     <div className="min-h-screen w-full flex" style={{ fontFamily: "'Inter', sans-serif" }}>
//       <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`}</style>

//       <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #3730a3 0%, #4f46e5 45%, #818cf8 100%)" }}>
//         <div className="bg-white rounded-2xl p-3.5 w-fit"><IMSLogo height={48} /></div>
//         <div>
//           <h1 className="text-5xl font-bold leading-tight mb-5" style={{ fontFamily: "'Sora', sans-serif" }}>Attendance &amp; analytics,<br />built for every classroom.</h1>
//           <p className="text-indigo-100 text-lg max-w-md leading-relaxed">One platform for mentors, operations, and admin — build schedules, mark attendance, and catch at-risk students before it's too late.</p>
//         </div>
//         <p className="text-indigo-200 text-sm">Trusted for Success · IMS Gujarat</p>
//       </div>

//       <div className="flex-1 flex items-center justify-center p-6 lg:p-16 bg-slate-50">
//         <div className="w-full max-w-md">
//           <div className="lg:hidden flex flex-col items-center mb-8">
//             <IMSLogo height={56} />
//             <p className="text-sm font-semibold text-slate-500 mt-2">Trusted for Success</p>
//           </div>

//           <h1 className="text-3xl font-bold text-slate-900 mb-1.5" style={{ fontFamily: "'Sora', sans-serif" }}>Mentor, Ops &amp; Admin Portal</h1>
//           <p className="text-sm text-slate-500 mb-8">Sign in to manage schedules, attendance &amp; analytics.</p>

//           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
//             <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Username</label>
//             <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" className="mt-1.5 mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
//             <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Password</label>
//             <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" onKeyDown={(e) => e.key === "Enter" && tryLogin(username, password)} className="mt-1.5 mb-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
//             {error && <p className="text-xs text-rose-600 mb-2">{error}</p>}
//             <button onClick={() => tryLogin(username, password)} className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-sm transition-colors">Login</button>
//           </div>

//           <div className="mt-7">
//             <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Demo accounts</p>
//             <div className="grid sm:grid-cols-2 gap-2">
//               <button onClick={() => tryLogin("admin", "admin123")} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
//                 {ADMIN.name} <span className="text-xs text-indigo-600 font-medium">Admin</span>
//               </button>
//               {OPERATIONS.map((o) => (
//                 <button key={o.id} onClick={() => tryLogin(o.username, o.password)} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
//                   {o.name} <span className="text-xs text-violet-600 font-medium">Ops</span>
//                 </button>
//               ))}
//               {MENTORS.map((m) => (
//                 <button key={m.id} onClick={() => tryLogin(m.username, m.password)} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
//                   {m.name} <span className="text-xs text-slate-400 font-medium">Mentor · {m.subject}</span>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================= SIDEBAR ============================= */

// function Sidebar({ user, view, setView, onLogout }) {
//   const mentorNav = [
//     { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
//     { key: "batches", label: "My Batches", icon: BookOpen },
//     { key: "take-attendance", label: "Take Attendance", icon: ClipboardCheck },
//     { key: "schedule", label: "Schedule", icon: CalendarClock },
//     { key: "atrisk", label: "At-Risk Students", icon: AlertTriangle },
//   ];
//   const adminNav = [
//     { key: "dashboard", label: "Institute Overview", icon: LayoutGrid },
//     { key: "batches", label: "All Batches", icon: BookOpen },
//     { key: "reports", label: "Reports", icon: BarChart3 },
//     { key: "mentors", label: "Mentors", icon: Users },
//     { key: "atrisk", label: "At-Risk Students", icon: AlertTriangle },
//     { key: "broadcast", label: "Broadcast", icon: Megaphone },
//   ];
//   const opsNav = [
//     { key: "dashboard", label: "Overview", icon: LayoutGrid },
//     { key: "schedule-builder", label: "Schedule Builder", icon: CalendarPlus },
//     { key: "take-attendance", label: "Take Attendance", icon: ClipboardCheck },
//     { key: "batch-transfer", label: "Batch Transfer", icon: ArrowLeftRight },
//     { key: "batches", label: "All Batches", icon: BookOpen },
//     { key: "mentors", label: "Mentors", icon: Users },
//   ];
//   const nav = user.role === "admin" ? adminNav : user.role === "operations" ? opsNav : mentorNav;
//   const roleLabel = user.role === "admin" ? "Administrator" : user.role === "operations" ? user.title || "Operations Team" : user.subject + " Mentor";

//   return (
//     <div className="w-72 shrink-0 h-screen sticky top-0 bg-slate-900 text-slate-300 flex flex-col">
//       <div className="px-6 py-6 flex items-center justify-between border-b border-slate-800 relative">
//         <div className="flex items-center gap-3 min-w-0">
//           <div className="bg-white rounded-lg p-1.5 shrink-0"><IMSLogo height={26} /></div>
//           <div className="min-w-0">
//             <p className="text-white text-sm font-semibold leading-tight" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat</p>
//             <p className="text-[11px] text-slate-500 leading-tight">Mentor CRM</p>
//           </div>
//         </div>
//         {user.role === "mentor" && <NotificationBell user={user} />}
//       </div>

//       <div className="flex-1 px-3 py-5 flex flex-col gap-1 overflow-y-auto">
//         {nav.map((item) => {
//           const Icon = item.icon;
//           const active = view === item.key;
//           return (
//             <button key={item.key} onClick={() => setView(item.key)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${active ? "bg-indigo-600 text-white" : "hover:bg-slate-800 text-slate-300"}`}>
//               <Icon size={18} />{item.label}
//             </button>
//           );
//         })}
//       </div>

//       <div className="px-3 py-5 border-t border-slate-800">
//         <div className="flex items-center gap-3 px-3 py-2 mb-2">
//           <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-semibold shrink-0">
//             {user.name.split(" ").map((n) => n[0]).join("")}
//           </div>
//           <div className="min-w-0">
//             <p className="text-sm font-medium text-white truncate">{user.name}</p>
//             <p className="text-[11px] text-slate-500 truncate">{roleLabel}</p>
//           </div>
//         </div>
//         <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
//           <LogOut size={18} /> Log out
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ============================= STUDENT DRAWER / TABLE ============================= */

// function StudentDrawer({ student, onClose }) {
//   if (!student) return null;
//   const risk = riskInfo(student);
//   const c = riskColor(risk.level);
//   const b = batchOf(student.batchId);
//   const msg = `Dear Parent, this is regarding ${student.name} (Roll No. ${student.rollNo}) from ${b?.name}. We wanted to inform you about their recent attendance/performance. Please contact the mentor for details. - IMS Gujarat`;
//   const recent = student.history.slice(-7);
//   return (
//     <div className="fixed inset-0 z-40 flex justify-end">
//       <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
//       <div className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto">
//         <div className="p-6 border-b border-slate-100 flex items-start justify-between">
//           <div>
//             <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{student.rollNo}</p>
//             <h2 className="text-xl font-bold text-slate-900 mt-1" style={{ fontFamily: "'Sora', sans-serif" }}>{student.name}</h2>
//             <p className="text-sm text-slate-500 mt-0.5">{b?.name} · {b?.subject}</p>
//           </div>
//           <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} /></button>
//         </div>

//         <div className="p-6 space-y-6">
//           <div className="flex items-center gap-6">
//             <RiskGauge percent={risk.pct} size={90} />
//             <div><Badge level={risk.level} /><p className="text-sm text-slate-500 mt-2">Overall attendance</p></div>
//           </div>

//           {risk.reasons.length > 0 && (
//             <div className={`rounded-xl p-4 ${c.bg} ring-1 ${c.ring}`}>
//               <p className={`text-sm font-semibold ${c.text} mb-1.5 flex items-center gap-1.5`}><AlertTriangle size={14} /> Risk factors</p>
//               <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">{risk.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
//             </div>
//           )}

//           <div>
//             <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Recent sessions</p>
//             <div className="flex gap-1.5">
//               {recent.map((h, i) => (
//                 <div key={i} className="flex-1 flex flex-col items-center gap-1">
//                   <StatusChip status={h.status} />
//                   <span className="text-[9px] text-slate-400">{h.date}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <div className="rounded-xl border border-slate-200 p-3.5"><p className="text-xs text-slate-500">Test score</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{student.marks}%</p></div>
//             <div className="rounded-xl border border-slate-200 p-3.5"><p className="text-xs text-slate-500">Sessions logged</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{student.history.length}</p></div>
//           </div>

//           <div className="rounded-xl border border-slate-200 p-4">
//             <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Contact</p>
//             <p className="text-sm text-slate-600">Student: +91 {student.phone}</p>
//             <p className="text-sm text-slate-600 mb-3">Parent: +91 {student.parentPhone}</p>
//             <WhatsAppButton phone={student.parentPhone} message={msg} label="Message parent on WhatsApp" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StudentTable({ students, onSelect }) {
//   const [query, setQuery] = useState("");
//   const filtered = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.rollNo.toLowerCase().includes(query.toLowerCase()));
//   return (
//     <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//       <div className="p-4 border-b border-slate-100 flex items-center gap-2">
//         <Search size={16} className="text-slate-400" />
//         <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student by name or roll no." className="text-sm w-full focus:outline-none placeholder:text-slate-400" />
//         <span className="text-xs text-slate-400 shrink-0">{filtered.length} students</span>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="text-left text-slate-400 border-b border-slate-100" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Student</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Phone</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Attendance</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Marks</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Last session</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase">Status</th>
//               <th className="px-5 py-3 font-medium text-xs uppercase text-right">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.map((s) => {
//               const risk = riskInfo(s);
//               const lastStatus = s.history[s.history.length - 1]?.status;
//               const msg = `Dear Parent, we noticed ${s.name} (Roll No. ${s.rollNo}) was marked ${STATUS_META[lastStatus]?.label.toLowerCase()} in a recent session at IMS Gujarat. Kindly confirm and let us know if support is needed. - IMS Gujarat`;
//               return (
//                 <tr key={s.id} onClick={() => onSelect(s)} className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors">
//                   <td className="px-5 py-3.5"><p className="font-medium text-slate-800">{s.name}</p><p className="text-xs text-slate-400">{s.rollNo}</p></td>
//                   <td className="px-5 py-3.5 text-slate-500">+91 {s.phone}</td>
//                   <td className="px-5 py-3.5">
//                     <div className="flex items-center gap-2">
//                       <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
//                         <div className={`h-full rounded-full ${risk.pct >= 85 ? "bg-emerald-500" : risk.pct >= 75 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${risk.pct}%` }} />
//                       </div>
//                       <span className="text-xs text-slate-500" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{risk.pct}%</span>
//                     </div>
//                   </td>
//                   <td className="px-5 py-3.5 text-slate-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{s.marks}%</td>
//                   <td className="px-5 py-3.5">{lastStatus && <StatusChip status={lastStatus} />}</td>
//                   <td className="px-5 py-3.5"><Badge level={risk.level} /></td>
//                   <td className="px-5 py-3.5 text-right"><WhatsAppButton phone={s.parentPhone} message={msg} compact label="Notify" /></td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// /* ============================= BATCHES ============================= */

// function BatchCard({ batch, students, onClick }) {
//   const list = studentsInBatch(students, batch.id);
//   const avg = avgAttendanceOfBatch(students, batch.id);
//   const risky = list.filter((s) => riskInfo(s).level !== "safe").length;
//   return (
//     <button onClick={onClick} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all w-full">
//       <div className="flex items-start justify-between mb-4">
//         <div>
//           <p className="font-semibold text-slate-900 text-lg" style={{ fontFamily: "'Sora', sans-serif" }}>{batch.name}</p>
//           <p className="text-sm text-slate-400 mt-1">{batch.subject} · {batch.room}</p>
//         </div>
//         <RiskGauge percent={avg} size={66} />
//       </div>
//       <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-50">
//         <span className="flex items-center gap-1.5"><Users size={14} /> {list.length} students</span>
//         {risky > 0 && <span className="flex items-center gap-1.5 text-rose-600 font-medium"><AlertTriangle size={14} /> {risky} at risk</span>}
//       </div>
//     </button>
//   );
// }

// function BatchesView({ user, setActiveBatch, allBatches = false }) {
//   const { students, batches } = useData();
//   const list = allBatches ? batches : batches.filter((b) => b.mentorId === user.id);
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{allBatches ? "All Batches" : "My Batches"}</h1>
//       <div style={autoGrid}>
//         {list.map((b) => (
//           <div key={b.id}>
//             <BatchCard batch={b} students={students} onClick={() => setActiveBatch(b.id)} />
//             {allBatches && <p className="text-xs text-slate-400 mt-2 px-1">Mentor: {mentorOf(b.id)?.name}</p>}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function BatchDetailView({ batchId, setView, prevView, onSelectStudent }) {
//   const { students, sessionLog, scheduleEntries } = useData();
//   const batch = batchOf(batchId);
//   if (!batch) return null;
//   const list = studentsInBatch(students, batchId);
//   const mentor = mentorOf(batchId);
//   const logs = sessionLog.filter((l) => l.batchId === batchId).slice(0, 6);

//   return (
//     <div className="space-y-6">
//       <button onClick={() => setView(prevView)} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800"><ArrowLeft size={15} /> Back</button>
//       <div className="flex items-center justify-between flex-wrap gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{batch.name}</h1>
//           <p className="text-sm text-slate-500 mt-1.5">{batch.subject} · {batch.timing} · {batch.room} · Mentor: {mentor?.name}</p>
//         </div>
//         <RiskGauge percent={avgAttendanceOfBatch(students, batchId)} size={84} />
//       </div>

//       <StudentTable students={list} onSelect={onSelectStudent} />

//       <div>
//         <p className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>Class schedule</p>
//         <BatchScheduleSheet batch={batch} entries={scheduleEntries} />
//       </div>

//       {logs.length > 0 && (
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance taken</p>
//           <div className="space-y-2.5">
//             {logs.map((l) => (
//               <div key={l.id} className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 p-4">
//                 <div className="min-w-0">
//                   <p className="text-sm font-medium text-slate-800 truncate">{l.topic}</p>
//                   <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1"><UserCog size={12} /> {l.conductedBy} · {l.date}</p>
//                 </div>
//                 <div className="flex items-center gap-1.5 shrink-0">
//                   <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">{l.P} P</span>
//                   <span className="text-xs font-medium text-rose-700 bg-rose-50 px-2 py-1 rounded-lg">{l.AB} AB</span>
//                   <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded-lg">{l.L} L</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ============================= TAKE ATTENDANCE (schedule-gated) ============================= */

// function TakeAttendanceView({ user, onSubmitted }) {
//   const { students, scheduleEntries, recordAttendance } = useData();
//   const isOps = user.role === "operations";
//   const statusOptions = isOps ? ["P", "AB", "L"] : ["P", "AB"];
//   const [date, setDate] = useState(TODAY_ISO);
//   const todaysEntries = isOps ? scheduleEntries.filter((e) => e.date === date) : scheduleEntries.filter((e) => e.date === date && e.mentorId === user.id);
//   const [batchId, setBatchId] = useState(todaysEntries[0]?.batchId || "");

//   useEffect(() => {
//     const entries = isOps ? scheduleEntries.filter((e) => e.date === date) : scheduleEntries.filter((e) => e.date === date && e.mentorId === user.id);
//     setBatchId(entries[0]?.batchId || "");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [date]);

//   const scheduleEntry = todaysEntries.find((e) => e.batchId === batchId);
//   const roster = batchId ? studentsInBatch(students, batchId) : [];
//   const [topic, setTopic] = useState("");
//   const [statusMap, setStatusMap] = useState({});

//   useEffect(() => {
//     setStatusMap(Object.fromEntries(roster.map((s) => [s.id, "P"])));
//     setTopic(scheduleEntry?.topic || "");
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [batchId, date]);

//   function setStatus(id, status) { setStatusMap((prev) => ({ ...prev, [id]: status })); }
//   function markAll(status) { setStatusMap(Object.fromEntries(roster.map((s) => [s.id, status]))); }

//   const counts = { P: 0, AB: 0, L: 0 };
//   Object.values(statusMap).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });

//   function submit() {
//     recordAttendance(batchId, formatDateLabel(date), topic.trim() || "Regular lecture", statusMap, user.name);
//     onSubmitted(`Attendance recorded for ${batchOf(batchId)?.name} on ${formatDateLabel(date)} — ${counts.P} present, ${counts.AB} absent, ${counts.L} on leave.`);
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><ClipboardCheck size={26} className="text-indigo-600" /> Take Attendance</h1>
//         <p className="text-sm text-slate-500 mt-1.5">
//           {isOps
//             ? "As Operations you can mark Present, Absent, or Leave for any scheduled class — mentors can only mark Present/Absent."
//             : "You can only take attendance for a batch that Operations has scheduled for you on that date. Marking a student on Leave is handled by the Operations team."}
//         </p>
//       </div>

//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
//         <div className="grid sm:grid-cols-2 gap-4">
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</label>
//             <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{isOps ? "Scheduled class" : "Scheduled batch"}</label>
//             <select value={batchId} onChange={(e) => setBatchId(e.target.value)} disabled={!todaysEntries.length} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-400">
//               {todaysEntries.length === 0 && <option value="">No class scheduled</option>}
//               {todaysEntries.map((e) => <option key={e.id} value={e.batchId}>{batchOf(e.batchId)?.name} · {to12Hour(e.time)}{isOps ? ` · ${mentorOf(e.batchId)?.name}` : ""}</option>)}
//             </select>
//           </div>
//         </div>

//         {!todaysEntries.length ? (
//           <div className="rounded-xl bg-amber-50 ring-1 ring-amber-200 p-5 flex items-start gap-3">
//             <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
//             <div>
//               <p className="text-sm font-semibold text-amber-800">{isOps ? `No classes are scheduled on ${formatFullDate(date)} yet.` : `No class scheduled for you on ${formatFullDate(date)}.`}</p>
//               <p className="text-sm text-amber-700 mt-0.5">{isOps ? "Add one from Schedule Builder first." : "Ask the Operations team to add it to the schedule — attendance unlocks automatically once it's on the calendar."}</p>
//             </div>
//           </div>
//         ) : (
//           <>
//             <div className="grid sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic / chapter covered</label>
//                 <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Thermodynamics — Chapter 4 revision" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//               </div>
//               {scheduleEntry?.topicCode && (
//                 <div>
//                   <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic code (from schedule)</label>
//                   <div className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{scheduleEntry.topicCode}</div>
//                 </div>
//               )}
//             </div>

//             <div className="flex items-center justify-between pt-2 flex-wrap gap-3">
//               <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>{counts.P} present · {counts.AB} absent{isOps ? ` · ${counts.L} leave` : ""} — of {roster.length}</p>
//               <div className="flex gap-2">
//                 <button onClick={() => markAll("P")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100">All Present</button>
//                 <button onClick={() => markAll("AB")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100">All Absent</button>
//                 {isOps && <button onClick={() => markAll("L")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100">All Leave</button>}
//               </div>
//             </div>

//             <div style={{ ...autoGrid, gap: "0.625rem", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }} className="max-h-[28rem] overflow-y-auto pr-1">
//               {roster.map((s) => (
//                 <div key={s.id} className="flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 bg-white">
//                   <div className="min-w-0">
//                     <p className="text-sm font-medium text-slate-800 truncate">{s.name}</p>
//                     <p className="text-xs text-slate-400">{s.rollNo}</p>
//                   </div>
//                   <div className="flex gap-1 shrink-0">
//                     {statusOptions.map((opt) => (
//                       <button key={opt} type="button" onClick={() => setStatus(s.id, opt)}
//                         className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center border transition-colors ${statusMap[s.id] === opt ? `${STATUS_META[opt].solid} text-white border-transparent` : "bg-white border-slate-200 text-slate-400 hover:bg-slate-50"}`}>
//                         {opt}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <button onClick={submit} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
//               <Send size={15} /> Submit attendance
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ============================= SCHEDULE BUILDER (Operations) ============================= */

// function ScheduleBuilderView({ user, onSubmitted }) {
//   const { batches, mentors, scheduleEntries, addScheduleEntry } = useData();
//   const [batchId, setBatchId] = useState(batches[0].id);
//   const [mentorId, setMentorId] = useState(mentorOf(batches[0].id)?.id || "");
//   const [date, setDate] = useState(TODAY_ISO);
//   const [time, setTime] = useState("10:00");
//   const [topic, setTopic] = useState("");
//   const [topicCode, setTopicCode] = useState("");
//   const [type, setType] = useState("lecture");

//   const [viewMode, setViewMode] = useState("batch");
//   const [viewBatchId, setViewBatchId] = useState(batches[0].id);
//   const [viewMentorId, setViewMentorId] = useState(mentors[0].id);

//   useEffect(() => { setMentorId(mentorOf(batchId)?.id || ""); }, [batchId]);

//   function submit() {
//     if (!batchId || !mentorId || !date || !time) return;
//     addScheduleEntry({ batchId, mentorId, date, time, topic: topic.trim() || "Regular lecture", topicCode: topicCode.trim(), type, createdBy: user.name });
//     const mentorName = mentors.find((m) => m.id === mentorId)?.name;
//     onSubmitted(`Schedule added — ${batchOf(batchId)?.name} on ${formatFullDate(date)} at ${to12Hour(time)}. ${mentorName} can now take attendance for that date.`);
//     setTopic(""); setTopicCode("");
//   }

//   const mentorEntries = scheduleEntries.filter((e) => e.mentorId === viewMentorId).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><CalendarPlus size={26} className="text-indigo-600" /> Schedule Builder</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Add a class to the calendar — the assigned mentor is notified and can take attendance only on that date.</p>
//       </div>

//       <div className="grid lg:grid-cols-5 gap-6">
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 h-fit">
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</label>
//             <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
//               {batches.map((b) => <option key={b.id} value={b.id}>{b.name} · {b.subject}</option>)}
//             </select>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Teacher / mentor for this class</label>
//             <select value={mentorId} onChange={(e) => setMentorId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
//               {mentors.map((m) => <option key={m.id} value={m.id}>{m.name} {m.id === mentorOf(batchId)?.id ? "(default)" : "(substitute)"}</option>)}
//             </select>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</label>
//               <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Time</label>
//               <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//             </div>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic code</label>
//               <input value={topicCode} onChange={(e) => setTopicCode(e.target.value)} placeholder="e.g. QA 4.8" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//             </div>
//             <div>
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Session type</label>
//               <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
//                 <option value="lecture">Regular lecture</option>
//                 <option value="online">Online session</option>
//                 <option value="exam">Exam / BMT</option>
//               </select>
//             </div>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Lecture / topic title</label>
//             <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Mock Test 6 review" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//           </div>
//           <button onClick={submit} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
//             <CalendarPlus size={15} /> Add to schedule
//           </button>
//         </div>

//         <div className="lg:col-span-3 space-y-4">
//           <div className="flex items-center gap-2 flex-wrap">
//             <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
//               <button onClick={() => setViewMode("batch")} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === "batch" ? "bg-indigo-600 text-white" : "text-slate-500"}`}>By Batch</button>
//               <button onClick={() => setViewMode("mentor")} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${viewMode === "mentor" ? "bg-indigo-600 text-white" : "text-slate-500"}`}>By Mentor</button>
//             </div>
//             {viewMode === "batch" ? (
//               <select value={viewBatchId} onChange={(e) => setViewBatchId(e.target.value)} className="ml-auto rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
//                 {batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
//               </select>
//             ) : (
//               <select value={viewMentorId} onChange={(e) => setViewMentorId(e.target.value)} className="ml-auto rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
//                 {mentors.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
//               </select>
//             )}
//           </div>

//           {viewMode === "batch" ? (
//             <BatchScheduleSheet batch={batchOf(viewBatchId)} entries={scheduleEntries} />
//           ) : (
//             <div id={`schedule-sheet-mentor-${viewMentorId}`} className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
//               <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3 min-w-0">
//                   <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-semibold shrink-0">{mentors.find((m) => m.id === viewMentorId)?.name.split(" ").map((n) => n[0]).join("")}</div>
//                   <div>
//                     <p className="font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>{mentors.find((m) => m.id === viewMentorId)?.name}</p>
//                     <p className="text-xs text-slate-400">{mentors.find((m) => m.id === viewMentorId)?.subject} Mentor</p>
//                   </div>
//                 </div>
//                 <div data-html2canvas-ignore="true">
//                   <ExportButton variant="dark" label="Export as Image" onExport={() => exportElementAsImage(`schedule-sheet-mentor-${viewMentorId}`, `Schedule_${fileSafe(mentors.find((m) => m.id === viewMentorId)?.name || "mentor")}.png`)} />
//                 </div>
//               </div>
//               <ScheduleSheetTable entries={mentorEntries} showBatchColumn />
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================= BATCH TRANSFER (Operations) ============================= */

// function BatchTransferView({ user, onSubmitted }) {
//   const { students, batches, batchLog, transferStudentBatch } = useData();
//   const [query, setQuery] = useState("");
//   const [selectedId, setSelectedId] = useState(null);
//   const [newBatchId, setNewBatchId] = useState("");
//   const [reason, setReason] = useState("");

//   const results = query.trim().length > 1 && !selectedId
//     ? students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.rollNo.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
//     : [];
//   const selected = students.find((s) => s.id === selectedId);

//   function submit() {
//     if (!selected || !newBatchId) return;
//     const fromName = batchOf(selected.batchId)?.name;
//     const toName = batchOf(newBatchId)?.name;
//     transferStudentBatch(selected, newBatchId, user.name, reason.trim() || "Not specified");
//     onSubmitted(`${selected.name} moved from ${fromName} to ${toName}. Past attendance stays recorded under ${fromName}.`);
//     setSelectedId(null); setQuery(""); setNewBatchId(""); setReason("");
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><ArrowLeftRight size={26} className="text-indigo-600" /> Batch Transfer</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Move a student to a different batch. Their attendance history before the move stays attributed to the old batch — nothing is rewritten.</p>
//       </div>

//       <div className="grid lg:grid-cols-5 gap-6">
//         <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 h-fit">
//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Search student</label>
//             <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2.5">
//               <Search size={15} className="text-slate-400 shrink-0" />
//               <input value={query} onChange={(e) => { setQuery(e.target.value); setSelectedId(null); }} placeholder="Name or roll no." className="text-sm w-full focus:outline-none" />
//             </div>
//             {!!results.length && (
//               <div className="mt-2 rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
//                 {results.map((s) => (
//                   <button key={s.id} onClick={() => { setSelectedId(s.id); setQuery(s.name); }} className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 text-sm flex items-center justify-between">
//                     <span className="font-medium text-slate-800">{s.name}</span>
//                     <span className="text-xs text-slate-400">{s.rollNo} · {batchOf(s.batchId)?.name}</span>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {selected && (
//             <div className="rounded-xl bg-slate-50 p-4">
//               <p className="text-sm font-semibold text-slate-800">{selected.name}</p>
//               <p className="text-xs text-slate-500 mt-0.5">{selected.rollNo} · Currently in {batchOf(selected.batchId)?.name}</p>
//             </div>
//           )}

//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Move to batch</label>
//             <select value={newBatchId} onChange={(e) => setNewBatchId(e.target.value)} disabled={!selected} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-400">
//               <option value="">Select new batch</option>
//               {batches.filter((b) => b.id !== selected?.batchId).map((b) => <option key={b.id} value={b.id}>{b.name} · {b.subject}</option>)}
//             </select>
//           </div>

//           <div>
//             <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Reason (optional)</label>
//             <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="e.g. Timing conflict, parent request" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
//           </div>

//           <button onClick={submit} disabled={!selected || !newBatchId} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
//             <ArrowLeftRight size={15} /> Transfer batch
//           </button>
//         </div>

//         <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Batch change log</p>
//           {!batchLog.length && <p className="text-sm text-slate-400">No batch changes yet.</p>}
//           <div className="space-y-2.5 max-h-[34rem] overflow-y-auto pr-1">
//             {batchLog.map((l) => (
//               <div key={l.id} className="rounded-xl bg-slate-50 border border-slate-100 p-4">
//                 <p className="text-sm font-medium text-slate-800">{l.studentName}</p>
//                 <p className="text-xs text-slate-500 mt-0.5">{batchOf(l.fromBatchId)?.name} → {batchOf(l.toBatchId)?.name}</p>
//                 <p className="text-xs text-slate-400 mt-1">By {l.changedBy} · {l.date}{l.reason ? ` · ${l.reason}` : ""}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================= SCHEDULE (Mentor view) ============================= */

// function ScheduleView({ user }) {
//   const { scheduleEntries } = useData();
//   const mine = scheduleEntries.filter((e) => e.mentorId === user.id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
//   const sessions = SESSIONS[user.id] || [];

//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Schedule</h1>

//       <div>
//         <p className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>Classes scheduled by Operations</p>
//         <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
//           <div className="px-6 py-4 bg-slate-900 text-white flex items-center gap-3">
//             <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-semibold shrink-0">{user.name.split(" ").map((n) => n[0]).join("")}</div>
//             <div>
//               <p className="font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>{user.name}</p>
//               <p className="text-xs text-slate-400">{user.subject} Mentor</p>
//             </div>
//           </div>
//           <ScheduleSheetTable entries={mine} showBatchColumn />
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//         <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Upcoming mentoring sessions</p>
//         <div className="grid sm:grid-cols-2 gap-3">
//           {sessions.map((s, i) => (
//             <div key={i} className="rounded-xl border border-slate-100 p-4 flex items-start gap-3">
//               <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0"><Clock size={16} /></div>
//               <div><p className="text-sm font-medium text-slate-800">{s.student}</p><p className="text-xs text-slate-400">{s.date} · {s.time}</p><p className="text-xs text-slate-500 mt-1">{s.purpose}</p></div>
//             </div>
//           ))}
//           {!sessions.length && <p className="text-sm text-slate-400">No sessions scheduled.</p>}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ============================= AT-RISK ============================= */

// function AtRiskView({ user, onSelectStudent }) {
//   const { students } = useData();
//   const pool = user.role === "admin" || user.role === "operations" ? students : students.filter((s) => batchOf(s.batchId)?.mentorId === user.id);
//   const flagged = pool.map((s) => ({ s, risk: riskInfo(s) })).filter((x) => x.risk.level !== "safe")
//     .sort((a, b) => (a.risk.level === "critical" ? -1 : 1) - (b.risk.level === "critical" ? -1 : 1));
//   const critical = flagged.filter((x) => x.risk.level === "critical").length;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><Radio size={24} className="text-rose-500" /> Potential At-Risk Students</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Flagged automatically from attendance and test performance patterns.</p>
//       </div>
//       <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
//         <StatCard label="Total Flagged" value={flagged.length} icon={AlertTriangle} tone="amber" />
//         <StatCard label="Critical" value={critical} icon={AlertTriangle} tone="rose" />
//         <StatCard label="Watch List" value={flagged.length - critical} icon={AlertTriangle} tone="indigo" />
//       </div>
//       <div className="grid gap-3">
//         {flagged.map(({ s, risk }) => {
//           const b = batchOf(s.batchId);
//           const c = riskColor(risk.level);
//           const msg = `Dear Parent, this is regarding ${s.name} (Roll No. ${s.rollNo}) from ${b?.name} at IMS Gujarat. We've noticed some concerns (${risk.reasons.join(", ")}) and would like to discuss support options. Please reach out at your convenience. - IMS Gujarat`;
//           return (
//             <div key={s.id} onClick={() => onSelectStudent(s)} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4 hover:shadow-md cursor-pointer transition-shadow">
//               <RiskGauge percent={risk.pct} size={64} />
//               <div className="flex-1 min-w-0">
//                 <div className="flex items-center gap-2 flex-wrap"><p className="font-medium text-slate-800">{s.name}</p><Badge level={risk.level} /></div>
//                 <p className="text-xs text-slate-400 mt-0.5">{b?.name} · Mentor: {mentorOf(s.batchId)?.name}</p>
//                 <p className={`text-xs mt-1 ${c.text}`}>{risk.reasons.join(" · ")}</p>
//               </div>
//               <WhatsAppButton phone={s.parentPhone} message={msg} label="Contact parent" />
//             </div>
//           );
//         })}
//         {!flagged.length && <p className="text-sm text-slate-400">No students currently flagged. 🎉</p>}
//       </div>
//     </div>
//   );
// }

// /* ============================= DASHBOARDS ============================= */

// function MentorDashboard({ user, setView, setActiveBatch }) {
//   const { students, batches, sessionLog, scheduleEntries } = useData();
//   const myBatches = batches.filter((b) => b.mentorId === user.id);
//   const myStudents = students.filter((s) => myBatches.some((b) => b.id === s.batchId));
//   const atRisk = myStudents.filter((s) => riskInfo(s).level !== "safe").length;
//   const avgAttendance = Math.round(myStudents.reduce((a, s) => a + computeAttendance(s.history), 0) / myStudents.length);
//   const chartData = myBatches.map((b) => ({ name: b.name, attendance: avgAttendanceOfBatch(students, b.id) }));
//   const recentLogs = sessionLog.filter((l) => myBatches.some((b) => b.id === l.batchId)).slice(0, 5);
//   const todaysClasses = scheduleEntries.filter((e) => e.date === TODAY_ISO && e.mentorId === user.id).length;

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between flex-wrap gap-3">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Good day, {user.name.split(" ")[0]} 👋</h1>
//           <p className="text-sm text-slate-500 mt-1.5">Here's how your batches are doing.</p>
//         </div>
//         <div className="text-right">
//           <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today</p>
//           <p className="text-sm font-medium text-slate-700">Wed, 8 Jul 2026 · {todaysClasses} class{todaysClasses !== 1 ? "es" : ""} scheduled</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
//         <StatCard label="My Students" value={myStudents.length} icon={GraduationCap} tone="indigo" sub={`Across ${myBatches.length} batches`} />
//         <StatCard label="Classes Today" value={todaysClasses} icon={CalendarClock} tone="emerald" sub="Set by Operations" />
//         <StatCard label="Avg. Attendance" value={`${avgAttendance}%`} icon={TrendingUp} tone="amber" />
//         <StatCard label="At-Risk Students" value={atRisk} icon={AlertTriangle} tone="rose" />
//       </div>

//       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
//         <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Batch-wise attendance</p>
//           <ResponsiveContainer width="100%" height={260}>
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
//               <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <Tooltip cursor={{ fill: "#f8fafc" }} />
//               <Bar dataKey="attendance" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={44} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance activity</p>
//           <div className="space-y-3">
//             {recentLogs.map((l) => (
//               <div key={l.id} className="flex items-start gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
//                 <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0"><ClipboardCheck size={15} /></div>
//                 <div className="min-w-0">
//                   <p className="text-sm font-medium text-slate-800 truncate">{batchOf(l.batchId)?.name}</p>
//                   <p className="text-xs text-slate-400">{l.conductedBy} · {l.date}</p>
//                   <p className="text-xs text-slate-500 mt-0.5">{l.P} P · {l.AB} AB · {l.L} L</p>
//                 </div>
//               </div>
//             ))}
//             {!recentLogs.length && <p className="text-sm text-slate-400">No lectures logged yet.</p>}
//           </div>
//         </div>
//       </div>

//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>Your batches</p>
//           <button onClick={() => setView("batches")} className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline">View all <ChevronRight size={13} /></button>
//         </div>
//         <div style={autoGrid}>
//           {myBatches.map((b) => <BatchCard key={b.id} batch={b} students={students} onClick={() => setActiveBatch(b.id)} />)}
//         </div>
//       </div>
//     </div>
//   );
// }

// function AdminDashboard({ setView, setActiveBatch }) {
//   const { students, batches, sessionLog } = useData();
//   const totalStudents = students.length;
//   const avgAttendance = Math.round(students.reduce((a, s) => a + computeAttendance(s.history), 0) / totalStudents);
//   const atRisk = students.filter((s) => riskInfo(s).level !== "safe").length;
//   const chartData = batches.map((b) => ({ name: b.name, attendance: avgAttendanceOfBatch(students, b.id) }));
//   const recentLogs = sessionLog.slice(0, 5);

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between flex-wrap gap-3">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Institute Overview</h1>
//           <p className="text-sm text-slate-500 mt-1.5">Live snapshot across all mentors and batches.</p>
//         </div>
//         <div className="text-right">
//           <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today</p>
//           <p className="text-sm font-medium text-slate-700">Wed, 8 Jul 2026</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-2 xl:grid-cols-5 gap-5">
//         <StatCard label="Students" value={totalStudents} icon={GraduationCap} tone="indigo" />
//         <StatCard label="Mentors" value={MENTORS.length} icon={Users} tone="slate" />
//         <StatCard label="Batches" value={batches.length} icon={BookOpen} tone="amber" />
//         <StatCard label="Avg. Attendance" value={`${avgAttendance}%`} icon={TrendingUp} tone="emerald" />
//         <StatCard label="At-Risk" value={atRisk} icon={AlertTriangle} tone="rose" />
//       </div>

//       <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
//         <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Institute attendance trend — last 7 days</p>
//           <ResponsiveContainer width="100%" height={260}>
//             <LineChart data={TREND}>
//               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
//               <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[60, 100]} />
//               <Tooltip />
//               <Line type="monotone" dataKey="attendance" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 4, fill: "#4f46e5" }} />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//         <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//           <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Attendance by batch</p>
//           <ResponsiveContainer width="100%" height={260}>
//             <BarChart data={chartData} layout="vertical" margin={{ left: 10 }}>
//               <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
//               <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={90} />
//               <Tooltip cursor={{ fill: "#f8fafc" }} />
//               <Bar dataKey="attendance" fill="#818cf8" radius={[0, 6, 6, 0]} barSize={9} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//         <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance activity — all mentors</p>
//         <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-3">
//           {recentLogs.map((l) => (
//             <div key={l.id} className="rounded-xl border border-slate-100 p-4">
//               <p className="text-xs font-medium text-indigo-600">{batchOf(l.batchId)?.name}</p>
//               <p className="text-sm font-medium text-slate-800 mt-1 truncate">{l.topic}</p>
//               <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><UserCog size={11} />{l.conductedBy}</p>
//               <p className="text-xs text-slate-400">{l.date} · {l.P} P · {l.AB} AB · {l.L} L</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div>
//         <div className="flex items-center justify-between mb-3">
//           <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>All batches</p>
//           <button onClick={() => setView("batches")} className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline">View all <ChevronRight size={13} /></button>
//         </div>
//         <div style={autoGrid}>
//           {batches.slice(0, 3).map((b) => <BatchCard key={b.id} batch={b} students={students} onClick={() => setActiveBatch(b.id)} />)}
//         </div>
//       </div>
//     </div>
//   );
// }

// function OperationsDashboard({ user, setView }) {
//   const { scheduleEntries, students } = useData();
//   const todays = scheduleEntries.filter((e) => e.date === TODAY_ISO);
//   const uniqueMentorsToday = new Set(todays.map((e) => e.mentorId)).size;
//   const totalStudents = students.length;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Good day, {user.name.split(" ")[0]} 👋</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Build the class schedule and keep every mentor in sync.</p>
//       </div>

//       <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
//         <StatCard label="Classes Today" value={todays.length} icon={CalendarClock} tone="indigo" />
//         <StatCard label="Mentors Covered Today" value={uniqueMentorsToday} icon={Users} tone="emerald" sub={`of ${MENTORS.length} total`} />
//         <StatCard label="Batches" value={BATCHES.length} icon={BookOpen} tone="amber" />
//         <StatCard label="Students" value={totalStudents} icon={GraduationCap} tone="slate" />
//       </div>

//       <div className="grid sm:grid-cols-2 gap-5">
//         <button onClick={() => setView("schedule-builder")} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all">
//           <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3"><CalendarPlus size={20} /></div>
//           <p className="font-semibold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Build the schedule</p>
//           <p className="text-sm text-slate-500 mt-1">Assign a batch, date, time, and mentor — attendance unlocks for them automatically.</p>
//         </button>
//         <button onClick={() => setView("batches")} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all">
//           <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3"><BookOpen size={20} /></div>
//           <p className="font-semibold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Browse all batches</p>
//           <p className="text-sm text-slate-500 mt-1">Check roster sizes, attendance health, and mentors across the institute.</p>
//         </button>
//       </div>

//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//         <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Today's schedule — {formatFullDate(TODAY_ISO)}</p>
//         {!todays.length && <p className="text-sm text-slate-400">Nothing scheduled today yet.</p>}
//         <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
//           {todays.map((e) => (
//             <div key={e.id} className="rounded-xl border border-slate-100 p-4">
//               <p className="text-xs font-semibold text-indigo-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{to12Hour(e.time)}</p>
//               <p className="text-sm font-medium text-slate-800 mt-1">{batchOf(e.batchId)?.name}</p>
//               <p className="text-xs text-slate-400 mt-0.5">{MENTORS.find((m) => m.id === e.mentorId)?.name || "Unassigned"}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// const REPORT_TYPES = [
//   { key: "faculty", label: "Faculty wise", dim: "faculty" },
//   { key: "mentor", label: "Mentor wise", dim: "mentor" },
//   { key: "batch", label: "Batch wise", dim: "batch" },
//   { key: "product", label: "Product wise", dim: "product" },
//   { key: "subject", label: "Subject wise", dim: "subject" },
//   { key: "period", label: "Month / Quarter / Year", dim: null },
// ];

// function ReportsView() {
//   const { students } = useData();
//   const [active, setActive] = useState("faculty");
//   const [date, setDate] = useState(TODAY_ISO);
//   const [period, setPeriod] = useState("month");

//   const activeType = REPORT_TYPES.find((r) => r.key === active);
//   const dateLabel = formatDateLabel(date);
//   const rows = activeType.dim ? computeReport(students, dateLabel, activeType.dim) : [];
//   const totalMarked = rows.reduce((a, r) => a + r.total, 0);
//   const overallPct = totalMarked ? Math.round(rows.reduce((a, r) => a + r.pct * r.total, 0) / totalMarked) : 0;
//   const periodData = period === "month" ? MONTHLY_TREND : period === "quarter" ? QUARTERLY_TREND : YEARLY_TREND;

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><BarChart3 size={26} className="text-indigo-600" /> Attendance Reports</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Daily attendance broken down by faculty, mentor, batch, product, and subject.</p>
//       </div>

//       <div className="flex flex-wrap gap-2">
//         {REPORT_TYPES.map((r) => (
//           <button key={r.key} onClick={() => setActive(r.key)} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${active === r.key ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300"}`}>
//             {r.label}
//           </button>
//         ))}
//       </div>

//       {active !== "period" ? (
//         <>
//           <div className="flex items-center justify-between flex-wrap gap-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//             <div>
//               <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</label>
//               <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 block rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="text-right">
//                 <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Overall attendance — {formatFullDate(date)}</p>
//                 <p className="text-4xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{totalMarked ? `${overallPct}%` : "—"}</p>
//               </div>
//               {!!rows.length && (
//                 <ExportButton label="Export PDF" onExport={() => exportElementAsPDF("report-export-area", `${fileSafe(activeType.label)}_Attendance_${fileSafe(formatFullDate(date))}.pdf`)} />
//               )}
//             </div>
//           </div>

//           {!rows.length ? (
//             <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-400">No attendance recorded for {formatFullDate(date)} yet.</div>
//           ) : (
//             <div id="report-export-area" className="space-y-6 bg-slate-50 p-1">
//               <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//                 <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat — {activeType.label} Attendance — {formatFullDate(date)}</p>
//                 <ResponsiveContainer width="100%" height={Math.max(220, rows.length * 42)}>
//                   <BarChart data={rows} layout="vertical" margin={{ left: 10 }}>
//                     <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
//                     <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//                     <YAxis type="category" dataKey="key" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={150} />
//                     <Tooltip cursor={{ fill: "#f8fafc" }} />
//                     <Bar dataKey="pct" fill="#4f46e5" radius={[0, 6, 6, 0]} barSize={18} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>

//               <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="bg-slate-900 text-white text-left">
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">{activeType.label}</th>
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">Present</th>
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">Absent</th>
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">Leave</th>
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">Total</th>
//                       <th className="px-5 py-3 text-xs font-semibold uppercase">Attendance %</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {rows.map((r) => (
//                       <tr key={r.key} className="border-b border-slate-100">
//                         <td className="px-5 py-3 font-medium text-slate-800">{r.key}</td>
//                         <td className="px-5 py-3 text-emerald-700">{r.P}</td>
//                         <td className="px-5 py-3 text-rose-700">{r.AB}</td>
//                         <td className="px-5 py-3 text-amber-700">{r.L}</td>
//                         <td className="px-5 py-3 text-slate-500">{r.total}</td>
//                         <td className="px-5 py-3 font-semibold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{r.pct}%</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           )}
//         </>
//       ) : (
//         <>
//           <div className="flex items-center justify-between flex-wrap gap-3">
//             <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
//               {["month", "quarter", "year"].map((p) => (
//                 <button key={p} onClick={() => setPeriod(p)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${period === p ? "bg-indigo-600 text-white" : "text-slate-500"}`}>{p[0].toUpperCase() + p.slice(1)}</button>
//               ))}
//             </div>
//             <ExportButton label="Export PDF" onExport={() => exportElementAsPDF("report-export-period", `Attendance_Trend_${fileSafe(period)}.pdf`)} />
//           </div>
//           <div id="report-export-period" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//             <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat — Attendance Trend — {period[0].toUpperCase() + period.slice(1)}ly</p>
//             <ResponsiveContainer width="100%" height={280}>
//               <BarChart data={periodData}>
//                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
//                 <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//                 <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//                 <Tooltip />
//                 <Bar dataKey="pct" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={44} />
//               </BarChart>
//             </ResponsiveContainer>
//             <p className="text-xs text-slate-400 mt-4">Aggregated trend shown for demo purposes — the daily reports above are computed live from actual attendance records.</p>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function MentorsView() {
//   const { students } = useData();
//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Mentors</h1>
//       <div style={autoGrid}>
//         {MENTORS.map((m) => {
//           const myBatches = BATCHES.filter((b) => b.mentorId === m.id);
//           const list = students.filter((s) => myBatches.some((b) => b.id === s.batchId));
//           const avg = Math.round(list.reduce((a, s) => a + computeAttendance(s.history), 0) / list.length);
//           const risky = list.filter((s) => riskInfo(s).level !== "safe").length;
//           return (
//             <div key={m.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold shrink-0">{m.name.split(" ").map((n) => n[0]).join("")}</div>
//                 <div className="min-w-0"><p className="font-semibold text-slate-900 truncate text-lg" style={{ fontFamily: "'Sora', sans-serif" }}>{m.name}</p><p className="text-sm text-slate-400">{m.subject} Mentor</p></div>
//               </div>
//               <div className="grid grid-cols-3 gap-2 text-center mb-4">
//                 <div className="bg-slate-50 rounded-lg py-2.5"><p className="text-sm font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{myBatches.length}</p><p className="text-[10px] text-slate-400 uppercase">Batches</p></div>
//                 <div className="bg-slate-50 rounded-lg py-2.5"><p className="text-sm font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{avg}%</p><p className="text-[10px] text-slate-400 uppercase">Avg. Att.</p></div>
//                 <div className="bg-slate-50 rounded-lg py-2.5"><p className={`text-sm font-bold ${risky ? "text-rose-600" : "text-slate-800"}`} style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{risky}</p><p className="text-[10px] text-slate-400 uppercase">At-Risk</p></div>
//               </div>
//               <div className="flex flex-wrap gap-1.5 mb-4">{myBatches.map((b) => <span key={b.id} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg">{b.name}</span>)}</div>
//               <div className="pt-3 border-t border-slate-50">
//                 <WhatsAppButton phone={m.phone} message={`Hi ${m.name}, this is a quick check-in from admin regarding your batches' progress. Please share an update when free. - IMS Gujarat Admin`} label="Message mentor" />
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function BroadcastView({ onSend }) {
//   const [selected, setSelected] = useState(MENTORS.map((m) => m.id));
//   const [message, setMessage] = useState("");
//   function toggle(id) { setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]); }
//   function send() {
//     if (!message.trim() || !selected.length) return;
//     const first = MENTORS.find((m) => m.id === selected[0]);
//     if (first) window.open(waLink(first.phone, message), "_blank");
//     onSend(`Broadcast sent to ${selected.length} mentor${selected.length > 1 ? "s" : ""}.`);
//     setMessage("");
//   }
//   return (
//     <div className="space-y-6 max-w-2xl">
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><Megaphone size={24} className="text-indigo-600" /> Broadcast to Mentors</h1>
//         <p className="text-sm text-slate-500 mt-1.5">Send a WhatsApp update to one or more mentors at once.</p>
//       </div>
//       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
//         <div>
//           <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Recipients</p>
//           <div className="flex flex-wrap gap-2">
//             {MENTORS.map((m) => (
//               <button key={m.id} onClick={() => toggle(m.id)} className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${selected.includes(m.id) ? "bg-indigo-50 border-indigo-300 text-indigo-700" : "bg-white border-slate-200 text-slate-500"}`}>
//                 {selected.includes(m.id) ? <CheckCircle2 size={15} /> : <Circle size={15} />}{m.name}
//               </button>
//             ))}
//           </div>
//         </div>
//         <div>
//           <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Message</p>
//           <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="e.g. Please submit this week's attendance sheets by Friday EOD." className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none" />
//         </div>
//         <button onClick={send} disabled={!message.trim() || !selected.length} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
//           <Send size={15} /> Send broadcast to {selected.length} mentor{selected.length !== 1 ? "s" : ""}
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ============================= SHELL ============================= */

// function Shell({ user, onLogout }) {
//   const [view, setView] = useState("dashboard");
//   const [prevView, setPrevView] = useState("dashboard");
//   const [activeBatch, setActiveBatch] = useState(null);
//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [toast, setToast] = useState("");

//   function navigate(v) { setPrevView(view); setView(v); }
//   function openBatch(id) { setPrevView(view); setActiveBatch(id); setView("batch-detail"); }

//   return (
//     <div className="min-h-screen bg-slate-50 flex" style={{ fontFamily: "'Inter', sans-serif" }}>
//       <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`}</style>
//       <Sidebar user={user} view={view} setView={navigate} onLogout={onLogout} />
//       <main className="flex-1 p-6 lg:p-10">
//         <div className="max-w-screen-2xl mx-auto w-full">
//           {view === "dashboard" && user.role === "mentor" && <MentorDashboard user={user} setView={navigate} setActiveBatch={openBatch} />}
//           {view === "dashboard" && user.role === "admin" && <AdminDashboard setView={navigate} setActiveBatch={openBatch} />}
//           {view === "dashboard" && user.role === "operations" && <OperationsDashboard user={user} setView={navigate} />}
//           {view === "batches" && <BatchesView user={user} setActiveBatch={openBatch} allBatches={user.role !== "mentor"} />}
//           {view === "batch-detail" && <BatchDetailView batchId={activeBatch} setView={navigate} prevView={prevView} onSelectStudent={setSelectedStudent} />}
//           {view === "take-attendance" && (user.role === "mentor" || user.role === "operations") && <TakeAttendanceView user={user} onSubmitted={setToast} />}
//           {view === "schedule" && user.role === "mentor" && <ScheduleView user={user} />}
//           {view === "schedule-builder" && user.role === "operations" && <ScheduleBuilderView user={user} onSubmitted={setToast} />}
//           {view === "batch-transfer" && user.role === "operations" && <BatchTransferView user={user} onSubmitted={setToast} />}
//           {view === "atrisk" && <AtRiskView user={user} onSelectStudent={setSelectedStudent} />}
//           {view === "mentors" && (user.role === "admin" || user.role === "operations") && <MentorsView />}
//           {view === "broadcast" && user.role === "admin" && <BroadcastView onSend={setToast} />}
//           {view === "reports" && user.role === "admin" && <ReportsView />}
//         </div>
//       </main>
//       <StudentDrawer student={selectedStudent} onClose={() => setSelectedStudent(null)} />
//       <Toast message={toast} onClose={() => setToast("")} />
//     </div>
//   );
// }

// export default function App() {
//   const [user, setUser] = useState(null);
//   if (!user) return <LoginScreen onLogin={setUser} />;
//   return (
//     <DataProvider>
//       <Shell user={user} onLogout={() => setUser(null)} />
//     </DataProvider>
//   );
// }


import React, { useState, useEffect, useContext, createContext } from "react";
import {
  LayoutGrid, Users, CalendarClock, AlertTriangle, Megaphone, LogOut,
  ChevronRight, ChevronLeft, MessageCircle, Search, X, TrendingUp, Clock, GraduationCap,
  BookOpen, Send, CheckCircle2, Circle, ArrowLeft, Radio, ClipboardCheck,
  UserCog, Bell, CalendarPlus, BarChart3, ArrowLeftRight, Download, Trash2
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";

/* ============================= BRAND ============================= */

const IMS_LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJsAAACUCAMAAACz6atrAAAAe1BMVEX///8kHiAAAAD6+vrW1ta1tbU3NzcjHyAlHSDz8/OhoaH29va6uboYERPp6env7+/j4+OGhoaWk5QfGRtZV1hgXV5GQ0TKysqrq6vd3d1SUlK/v79kZGRtbW1MTEzQ0NB3dnYqJScYFxcwLS4NBgh+fn4REBAQAAY9Pj3dP9kXAAAIL0lEQVR4nO2aeXuzKhPGCbhEXEGjqLjEJcn3/4TvgCZNl+e06XlMe66X+4+Uqok/hxmYAREyMjIyMjIyMjIyMjIyMjIyMjIyMjJ6prykqymfm0OWZbJn1C6s+KeZtCJ7zpwBv1I4Vg0tf5YrttgIKGcnaxgVddF1RW1T1md5qhAbO/opsohWE8ZuI7rEf32GxFbAHKDLZ+snyMoe46Hl6t4kKjvBe1nleXsAC9aWho2EPAJe7T2ZLJknfJoLQIgC1lxUD55DrUm1j9kslL9ZFPpc1s8k83mKRw6xGIssDc9hunujNJymweEWQSSowPGSp6EVBzxxcPOiP+Jw574FuwGCyQR0qJ1j134SmphwAx1WV8P0zmBvFJ4dGiOPD1j6n//wvxaZ8ZGCzeQ/mezeeI4gyMpxu/145zV4LJHH3HC33+8/Z9vvw3OWoHjG7tZwcYYbH1kO/gLWTdMJDM2noduWrVGOYx/DL/Tmi9wUMx8JPG4ZroThhiCKPwuBt2yuiysF52yWAhBU4zyGMN3v7jzN3d13rzrxYXfj3kcMz2QrtmhyE2TjdNFqERcG2qsd79vr6VsTS4IkDrZiY1gg65geF117Cx9zmNYH9e+EwxwmqfDO0dakSV1IUXIaN5pcO3wgXhvCPZRqZSD35AjlQ36Qn3Zp2uiZv5ZX4005K32wtzgMKdAV4HJ8G7YedxAHu5UtgFh1MbtmaHGPT7c5XQzp4mM337ed1J3g0S7OJildjCWKx/SOzZ3Y3fmseGnXIdgJ8zvP7zAcqMFwm8ys6mfptLtjC+V92L0KQYrd4XJ/IAG2MEMEt+jvxyppnMQ/hPds+M+JmZeFEDjLFwlZ2fauBYP3BtEQXSQqVQTe2NLjesq/+hBBXrSaJZh2ehYgImsbyDM120RhCNog07TAuWp8zzbJlTpz6HpRmTtssUs0jpo4cdUYMnIL2HbhjIotIrUAd+Ov2PAaCQyneC1ZJB6uzt66y+zp1byBsuGYKrbMS8b577PVuED95N6zrRY4hPtrR+WDezuKb3FLSq5H3116iaNL8/fZbLBNc959wJYB2zoX5TDE3Niyu293zuDud+kYxfkmbB2wfWS3P7BdJxAlAiOQYnPiTdg+8LdP2ELsBGVM1sBVbGG1jb91EwfbPdKn7ACTfNus2e4xBbaedKcN4lSPb5C6fZ3NRglrx2NxY9tsfCPSieIKJvgH2EDJdbqHPt1DxTDjLSZ7Ck9Mw4fs9vJgYC93H8JcivMN0CAPaVB0/B4bVGYDWNwGRLEFG9ytVJH6Zbb+pZQvVGUWtj6pNqq1Okj5/Ze89xXbdV54Nb6NvIt84pUBTGUwMA4b5r2kAYQ6DHOp1KbpRTfkmIInLc2j66b5ehSaeHepstY5TzoLZshzNokEpegEPSJwqtfZ0r076MbgqhF/WXxbyq6lqarDva7I9qoshKwFHm4bb1OikJbDKPBQUb+7ljURPNZhwzVMhnsC8fA43DlXw8hly7Vpr1JJG3900WGPZQQTMmRNW9X1Gq7Fs4eK8fyV9a2Fa78PU6ZKobT4/Pf/laIKV5FaJP+i6VS0OmAviiHIt7Saki+xA6NZnZ/Dz8nUuuXIfZRU+LLx6tsCxzHmMfLEBX9Kl2KXldCfI66etFReO3i0feQF7R6Mp0av+wUj0F4rnSaHQ03YZfAwT9sAidgJ52p53uJw3zBd1rpe2OBPiHHObKIW+jGWW0fBK3UV3FvtfvilkMdhAoWrVPvktrxTZwOo749i6xh4q6KZMD7YujCNasrmRmZVlcmmZzSwiD7KoGxun04GIp269fHA6jW1Jb7neWQh8Tsq1S5XW//ULi+pm3zZWgNbFZ2lVNSCy1EfbeiP7Z9qRYUKB7xsBELOEa7/OCwof6Az3yspKOvloQJ/O8hm5r8E60Xa3Tz/l1G91S/H+/+VZT9JxeMuIFznKRo32+P6Ef3qh9GjFcyP/3xVv2SzvmDvLoyszV4fYJXMpPxgN/YVxLgsNgT2u3d7aM/brV74AYTqg2U8i73619GXEP7ORPYBkrzt8nBSBVD0oYiojvV9lUdC4ZzF0Freb/MSdFFspGxVwhZZaoNIfQGOcb3kTFQq7qt5zCs99biJxo30J7TJ2vwe24nJ5AIpdc9RPdM5lpCLF4eaMUTYgfNWsfl0YIl3oHbWoa6dewVUY7WxGl+gkpkp8vvelgIVFaWO72VUyIjMog8Qo4x+xvFHNgxFy8pWWWBFW4KTgYEyq8h9FC8bHOQYqwsQHLJOnZ7uicAXQbwWzAJ3573a9YqgUEUJYqqS5lYFxvRz4P8uGxngxxXbzFFzqT0kJLJcYdcHu1eed9T+5h+jZFB55KWwDqvrEWJjStTbNIySvNbrqnrX0qt4XfMsctS7caPsvjVaabu5L2wxbXNfsTlFV3SeVMt845WtVHuPRLHpe+kPKsliNz/X5rVzdTzO7a7rSoiqE4dCzWXkG3Q3ttxGSFK1A9kmEH/+SY8NfIZLlj4FNi+Hkc66xN1qN5Vdck4qONoI1Ojotkb12o/fUG1W6N5WfeTf6VRyseHmwMadWjgczUXRk9q1CG3rgieJIyw6aLt5OEJ1ZVna3Re2eS5rGSGew1cpANAkCBCvupJ6pUM7WlssodTvS5t/q1ML4FKvBvq2KC3oBAFFE6kDD3XUhlOJsKNCVytEvbdY2gLsGa/+Ewtqq162qfoqigJRqFpbBKX6orCIVwuwOXz86tnxYf3qp4mtJ+kbEwPFT1LzcBeR5+lxuxkZGRkZGRkZGRkZGRkZGRkZGRkZGf2n9D9Ep5nutEzpYwAAAABJRU5ErkJggg==";

/* ============================= PEOPLE ============================= */

const ADMIN = { id: "admin", username: "admin", password: "admin123", name: "Tridal Upadhyay", role: "admin" };

const OPERATIONS = [
  { id: "o1", username: "meera.ops", password: "ims123", name: "Meera Solanki", role: "operations", title: "Operations Lead" },
  { id: "o2", username: "kunal.ops", password: "ims123", name: "Kunal Rana", role: "operations", title: "Operations Executive" },
];

const MENTORS = [
  { id: "m1", name: "Digant Purani", username: "digant.purani", password: "ims123", subject: "DILR", phone: "9426565669", role: "mentor" },
  { id: "m2", name: "Akshay Solanki", username: "akshay.solanki", password: "ims123", subject: "QA", phone: "919825011002", role: "mentor" },
  { id: "m3", name: "Anoop Tiwari", username: "anoop.tiwari", password: "ims123", subject: "QA", phone: "919825011003", role: "mentor" },
  { id: "m4", name: "Shruti Pisalkar", username: "shruti.pisalkar", password: "ims123", subject: "VARC", phone: "919825011004", role: "mentor" },
];

const BATCHES = [
  { id: "b1", name: "26CA06", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Fri, 7:00–9:00 AM", room: "Hall A", center: "Vadodara" },
  { id: "b2", name: "26CA05", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Fri, 6:00–8:00 PM", room: "Hall B", center: "Vadodara" },
  { id: "b3", name: "26CA02", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Sat–Sun, 10:00 AM–1:00 PM", room: "Hall C", center: "Vadodara" },
  { id: "b4", name: "26CA03", subject: "DILR", product: "CAT", mentorId: "m1", timing: "Mon–Wed–Fri, 4:00–6:00 PM", room: "Hall A", center: "Vadodara" },

  { id: "b5", name: "CAT-25 Afternoon", subject: "QA", product: "CAT", mentorId: "m2", timing: "Mon–Fri, 1:00–3:00 PM", room: "Hall D", center: "Vadodara" },
  { id: "b6", name: "GRE Batch", subject: "QA", product: "UG", mentorId: "m2", timing: "Tue–Thu, 7:00–9:00 PM", room: "Hall B", center: "Vadodara" },
  { id: "b7", name: "Bank-PO Batch", subject: "QA", product: "UG", mentorId: "m2", timing: "Sat–Sun, 3:00–5:00 PM", room: "Hall C", center: "Vadodara" },
  { id: "b8", name: "SSC Foundation", subject: "QA", product: "UG", mentorId: "m2", timing: "Mon–Fri, 8:00–9:30 AM", room: "Hall E", center: "Vadodara" },

  { id: "b9", name: "CAT Foundation", subject: "VARC", product: "CAT", mentorId: "m3", timing: "Mon–Fri, 4:00–6:00 PM", room: "Hall A", center: "Vadodara" },
  { id: "b10", name: "GMAT Batch", subject: "VARC", product: "CMAT", mentorId: "m3", timing: "Sat–Sun, 9:00–11:30 AM", room: "Hall D", center: "Vadodara" },
  { id: "b11", name: "Olympiad Batch", subject: "VARC", product: "UG", mentorId: "m3", timing: "Wed, 5:00–7:00 PM", room: "Hall F", center: "Vadodara" },
  { id: "b12", name: "NMAT Evening", subject: "VARC", product: "CMAT", mentorId: "m3", timing: "Mon–Fri, 6:30–8:30 PM", room: "Hall C", center: "Vadodara" },

  { id: "b13", name: "CAT Verbal Batch", subject: "English", product: "CAT", mentorId: "m4", timing: "Mon–Fri, 9:00–10:30 AM", room: "Hall E", center: "Vadodara" },
  { id: "b14", name: "GRE Verbal", subject: "English", product: "CLAT", mentorId: "m4", timing: "Tue–Thu, 5:00–7:00 PM", room: "Hall B", center: "Vadodara" },
  { id: "b15", name: "IELTS Batch", subject: "English", product: "CLAT", mentorId: "m4", timing: "Sat–Sun, 11:00 AM–1:00 PM", room: "Hall F", center: "Vadodara" },
  { id: "b16", name: "SSC English", subject: "English", product: "UG", mentorId: "m4", timing: "Mon–Fri, 3:00–4:00 PM", room: "Hall D", center: "Vadodara" },
];

const TODAY_ISO = "2026-07-08";
const DATE_LABELS = ["02 Jul", "03 Jul", "04 Jul", "05 Jul", "06 Jul", "07 Jul", "08 Jul"];

const FIRST = ["Aarav","Isha","Kabir","Meera","Rohan","Diya","Vivaan","Ananya","Arjun","Sneha","Karan","Riya","Yash","Tanvi","Dev","Pooja","Nikhil","Simran","Aditya","Neha","Manav","Priyansh","Ira","Om","Kavya","Reyansh","Anika","Vihaan","Sanya","Dhruv","Mira","Aryan","Nisha","Parth","Juhi","Rishi","Vidhi","Harsh","Payal","Krish"];
const LAST = ["Shah","Mehta","Desai","Joshi","Trivedi","Patel","Vora","Bhatt","Rana","Chauhan","Parekh","Thakkar","Gandhi","Modi","Sheth","Doshi","Panchal","Vaidya","Raval","Zaveri","Amin","Bavishi","Kapadia","Oza"];

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/* ============================= ATTENDANCE STATUS ============================= */

const STATUS_META = {
  P: { label: "Present", short: "P", bg: "bg-emerald-50", text: "text-emerald-700", solid: "bg-emerald-600", ring: "ring-emerald-200" },
  AB: { label: "Absent", short: "AB", bg: "bg-rose-50", text: "text-rose-700", solid: "bg-rose-600", ring: "ring-rose-200" },
  L: { label: "Leave", short: "L", bg: "bg-amber-50", text: "text-amber-700", solid: "bg-amber-500", ring: "ring-amber-200" },
};

function buildStudents() {
  const students = [];
  let sid = 1;
  BATCHES.forEach((batch, bIdx) => {
    const mentorName = MENTORS.find((m) => m.id === batch.mentorId).name;
    for (let i = 0; i < 30; i++) {
      const seed = bIdx * 97 + i * 13 + 5;
      const name = `${FIRST[(sid * 3 + bIdx) % FIRST.length]} ${LAST[(sid * 7 + bIdx) % LAST.length]}`;

      let attendanceProb, marksRange, forceAbsentTail = false;
      if (i === 0) { attendanceProb = 0.97; marksRange = [88, 97]; }
      else if (i === 1) { attendanceProb = 0.5; marksRange = [30, 42]; forceAbsentTail = true; }
      else if (i === 2) { attendanceProb = 0.72; marksRange = [55, 65]; }
      else if (i === 3) { attendanceProb = 0.55; marksRange = [70, 85]; }
      else if (i === 4) { attendanceProb = 0.93; marksRange = [38, 44]; }
      else { attendanceProb = 0.68 + seededRandom(seed + 3) * 0.3; marksRange = [45, 92]; }

      const history = DATE_LABELS.map((date, d) => {
        const r = seededRandom(seed + d * 2);
        let status;
        if (r < attendanceProb) status = "P";
        else {
          const r2 = seededRandom(seed + d * 2 + 1);
          status = r2 < 0.25 ? "L" : "AB";
        }
        return { date, status, topic: null, conductedBy: mentorName, batchId: batch.id };
      });
      if (forceAbsentTail) {
        history[4].status = "AB"; history[5].status = "AB"; history[6].status = "AB";
      }

      const marks = Math.round(marksRange[0] + seededRandom(seed + 19) * (marksRange[1] - marksRange[0]));

      students.push({
        id: `s${sid}`,
        name,
        rollNo: `IMS${1000 + sid}`,
        phone: `98${(20000000 + sid * 137).toString().slice(0, 8)}`,
        parentPhone: `97${(20000000 + sid * 211).toString().slice(0, 8)}`,
        batchId: batch.id,
        marks: Math.min(98, Math.max(28, marks)),
        history,
      });
      sid++;
    }
  });
  return students;
}

const INITIAL_SESSION_LOG = [
  { id: "l1", batchId: "b3", date: "07 Jul", topic: "Mock Test 5 — Invigilation", conductedBy: "Akshay Solanki", P: 27, AB: 2, L: 1, total: 30 },
  { id: "l2", batchId: "b9", date: "06 Jul", topic: "Substitute session — Doubt clearing", conductedBy: "Shruti Pisalkar", P: 24, AB: 4, L: 2, total: 30 },
  { id: "l3", batchId: "b1", date: "08 Jul", topic: "Kinematics — Problem Sheet 4", conductedBy: "Digant Purani", P: 28, AB: 1, L: 1, total: 30 },
  { id: "l4", batchId: "b13", date: "08 Jul", topic: "Reading Comprehension Drill", conductedBy: "Shruti Pisalkar", P: 29, AB: 0, L: 1, total: 30 },
];

/* ============================= SCHEDULE (built by Operations) ============================= */

const SUBJECT_TOPIC_POOL = {
  DILR: [
    { code: "DI 4.1", title: "Data Interpretation Misc Sets" },
    { code: "LR 4.1", title: "Logical Reasoning Misc Sets" },
    { code: "DI 4.2", title: "Caselets — The Chaos" },
    { code: "LR 4.2", title: "Arrangements & Puzzles" },
    { code: "DI 4.3", title: "Bar Graphs & Tables" },
    { code: "LR 4.3", title: "Set Theory Maxima Minima" },
  ],
  QA: [
    { code: "QA 4.6", title: "Number Systems" },
    { code: "QA 4.7", title: "Algebra — The Foundation" },
    { code: "QA 4.8", title: "Applications of P&C and Probability" },
    { code: "QA 4.9", title: "Factorial & Base System" },
    { code: "QA 5.0", title: "Geometry Foundations" },
    { code: "QA 5.1", title: "Time Speed Distance" },
  ],
  VARC: [
    { code: "VA 4.1", title: "Reading Comprehension — Traps of RC" },
    { code: "VA 4.2", title: "Complex Questions / CAT-like RC" },
    { code: "VA 3.3", title: "Odd Sentences" },
    { code: "VA 4.3", title: "Para Jumbles" },
    { code: "VA 4.4", title: "Critical Reasoning" },
    { code: "VA 4.5", title: "Summary Questions" },
  ],
  English: [
    { code: "EN 3.1", title: "Vocabulary Builder" },
    { code: "EN 3.2", title: "Grammar Fundamentals" },
    { code: "EN 3.3", title: "Reading Comprehension Drill" },
    { code: "EN 3.4", title: "Sentence Correction" },
    { code: "EN 3.5", title: "Speaking Practice" },
    { code: "EN 3.6", title: "Essay Writing" },
  ],
};

function isoFromDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Batches have one fixed time slot (e.g. "Mon–Fri, 7:00–9:00 AM"); every session in that batch uses it. */
function deriveTimeFromBatchTiming(timing) {
  const m = String(timing).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!m) return "09:00";
  let h = parseInt(m[1], 10);
  const min = m[2];
  const ap = m[3].toUpperCase();
  if (ap === "PM" && h < 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}

function buildScheduleEntries() {
  const entries = [];
  let sid = 1;
  BATCHES.forEach((batch) => {
    const pool = SUBJECT_TOPIC_POOL[batch.subject] || SUBJECT_TOPIC_POOL.QA;
    for (let week = 0; week < 4; week++) {
      [0, 2].forEach((dayOffset, di) => {
        const base = new Date(2026, 6, 6);
        base.setDate(base.getDate() + week * 7 + dayOffset);
        const iso = isoFromDate(base);
        const idx = (week * 2 + di) % pool.length;
        const isExam = week === 1 && di === 1;
        const isOnline = !isExam && (week + di) % 3 === 1;
        entries.push({
          id: `sch${sid}`,
          batchId: batch.id,
          mentorId: batch.mentorId,
          date: iso,
          time: isOnline ? "22:00" : di === 0 ? "16:00" : "18:00",
          topicCode: isExam ? "BMT" : pool[idx].code,
          topic: isExam ? `Mock Test ${week + 1} — Full Syllabus` : isOnline ? `${pool[idx].title} — ONLINE` : pool[idx].title,
          type: isExam ? "exam" : isOnline ? "online" : "lecture",
          createdBy: week % 2 === 0 ? "Meera Solanki" : "Kunal Rana",
        });
        sid++;
      });
    }
  });
  return entries;
}

const INITIAL_SCHEDULE_ENTRIES = buildScheduleEntries();

const SESSIONS = {
  m1: [
    { student: "Rohan Vora", date: "9 Jul", time: "5:00 PM", purpose: "Attendance concern discussion" },
    { student: "Diya Patel", date: "10 Jul", time: "3:30 PM", purpose: "Career guidance — CAT strategy" },
  ],
  m2: [{ student: "Karan Bhatt", date: "12 Jul", time: "11:00 AM", purpose: "Mock test performance review" }],
  m3: [
    { student: "Ira Shah", date: "9 Jul", time: "6:00 PM", purpose: "Weekly progress check-in" },
    { student: "Om Trivedi", date: "11 Jul", time: "5:00 PM", purpose: "Attendance concern discussion" },
  ],
  m4: [{ student: "Sanya Modi", date: "10 Jul", time: "4:00 PM", purpose: "IELTS speaking mock feedback" }],
};

const TREND = [
  { day: "Mon", attendance: 88 }, { day: "Tue", attendance: 85 }, { day: "Wed", attendance: 81 },
  { day: "Thu", attendance: 77 }, { day: "Fri", attendance: 84 }, { day: "Sat", attendance: 89 }, { day: "Sun", attendance: 91 },
];

const MONTHLY_TREND = [
  { label: "Jan", pct: 82 }, { label: "Feb", pct: 85 }, { label: "Mar", pct: 79 }, { label: "Apr", pct: 88 },
  { label: "May", pct: 84 }, { label: "Jun", pct: 87 }, { label: "Jul", pct: 83 },
];
const QUARTERLY_TREND = [
  { label: "Q1 2026", pct: 82 }, { label: "Q2 2026", pct: 86 }, { label: "Q3 2026 (partial)", pct: 84 },
];
const YEARLY_TREND = [
  { label: "2024", pct: 80 }, { label: "2025", pct: 84 }, { label: "2026 (YTD)", pct: 85 },
];

/* ============================= PURE HELPERS ============================= */

function computeAttendance(history) {
  if (!history.length) return 0;
  return Math.round((history.filter((h) => h.status === "P").length / history.length) * 100);
}
function consecutiveAbsences(history) {
  let run = 0;
  for (let i = history.length - 1; i >= 0; i--) { if (history[i].status === "AB") run++; else break; }
  return run;
}
function riskInfo(student) {
  const pct = computeAttendance(student.history);
  const reasons = [];
  if (pct < 75) reasons.push("Low attendance");
  if (student.marks < 45) reasons.push("Low test performance");
  const consec = consecutiveAbsences(student.history);
  if (consec >= 3) reasons.push(`${consec} consecutive absences`);
  const level = reasons.length === 0 ? "safe" : reasons.length === 1 ? "watch" : "critical";
  return { level, reasons, pct };
}
function riskColor(level) {
  if (level === "critical") return { bg: "bg-rose-50", text: "text-rose-700", ring: "ring-rose-200", dot: "bg-rose-500" };
  if (level === "watch") return { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-200", dot: "bg-amber-500" };
  return { bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200", dot: "bg-emerald-500" };
}
function waLink(phone, message) { return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`; }
function studentsInBatch(students, batchId) { return students.filter((s) => s.batchId === batchId); }
function avgAttendanceOfBatch(students, batchId) {
  const arr = studentsInBatch(students, batchId);
  if (!arr.length) return 0;
  return Math.round(arr.reduce((a, s) => a + computeAttendance(s.history), 0) / arr.length);
}
function mentorOf(batchId) { return MENTORS.find((m) => m.id === BATCHES.find((b) => b.id === batchId)?.mentorId); }
function batchOf(id) { return BATCHES.find((b) => b.id === id); }
function computeReport(students, dateLabel, dimension) {
  const groups = {};
  students.forEach((s) => {
    const entry = s.history.find((h) => h.date === dateLabel);
    if (!entry) return;
    let key;
    if (dimension === "faculty") key = entry.conductedBy || mentorOf(entry.batchId)?.name || "Unknown";
    else if (dimension === "mentor") key = mentorOf(entry.batchId)?.name || "Unknown";
    else if (dimension === "batch") key = batchOf(entry.batchId)?.name || "Unknown";
    else if (dimension === "product") key = batchOf(entry.batchId)?.product || "Unknown";
    else if (dimension === "subject") key = batchOf(entry.batchId)?.subject || "Unknown";
    if (!groups[key]) groups[key] = { key, P: 0, AB: 0, L: 0, total: 0 };
    groups[key][entry.status] = (groups[key][entry.status] || 0) + 1;
    groups[key].total++;
  });
  return Object.values(groups)
    .map((g) => ({ ...g, pct: g.total ? Math.round((g.P / g.total) * 100) : 0 }))
    .sort((a, b) => b.pct - a.pct);
}
function formatDateLabel(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short" });
  return `${day} ${month}`;
}
function formatFullDate(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" });
}
function formatLongDate(isoDate) {
  const d = new Date(isoDate + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function to12Hour(time24) {
  const [h, m] = time24.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}
function fileSafe(str) {
  return String(str).replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "");
}

function downloadDataUrl(dataUrl, filename) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/** Draws a simple branded table (header bar + optional info strip + table rows) onto a canvas, no external deps. */
function drawTableCanvas({ title, subtitle, infoRows = [], columns, rows, rowColor, headerGradient = ["#ea580c", "#f59e0b"] }) {
  const width = columns.reduce((a, c) => a + c.width, 0);
  const rowHeight = 30;
  const headerHeight = 64;
  const infoHeight = infoRows.length ? 44 : 0;
  const tableHeaderHeight = 30;
  const height = headerHeight + infoHeight + tableHeaderHeight + rows.length * rowHeight + 12;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, headerGradient[0]);
  grad.addColorStop(1, headerGradient[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, headerHeight);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText(title, 20, 30);
  ctx.font = "12px sans-serif";
  ctx.fillText(subtitle, 20, 50);

  let y = headerHeight;
  if (infoRows.length) {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, y, width, infoHeight);
    ctx.strokeStyle = "#e2e8f0";
    ctx.strokeRect(0, y, width, infoHeight);
    const colW = width / infoRows.length;
    infoRows.forEach((info, i) => {
      const x = i * colW + 14;
      ctx.fillStyle = "#94a3b8";
      ctx.font = "9px monospace";
      ctx.fillText(String(info.label).toUpperCase(), x, y + 17);
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(String(info.value), x, y + 34);
    });
    y += infoHeight;
  }

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, y, width, tableHeaderHeight);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px sans-serif";
  let x = 0;
  columns.forEach((c) => { ctx.fillText(c.label.toUpperCase(), x + 10, y + 19); x += c.width; });
  y += tableHeaderHeight;

  rows.forEach((row, ri) => {
    ctx.fillStyle = rowColor ? rowColor(ri) : (ri % 2 === 0 ? "#ffffff" : "#f8fafc");
    ctx.fillRect(0, y, width, rowHeight);
    ctx.strokeStyle = "#f1f5f9";
    ctx.beginPath(); ctx.moveTo(0, y + rowHeight); ctx.lineTo(width, y + rowHeight); ctx.stroke();
    let cx = 0;
    row.forEach((cell, ci) => {
      ctx.fillStyle = "#1e293b";
      ctx.font = "11px sans-serif";
      const text = String(cell);
      const truncated = text.length > 60 ? text.slice(0, 58) + "…" : text;
      ctx.fillText(truncated, cx + 10, y + 19);
      cx += columns[ci].width;
    });
    y += rowHeight;
  });

  return canvas;
}

function exportBatchScheduleImage(batch, entries) {
  const mentor = mentorOf(batch.id);
  const sorted = entries.filter((e) => e.batchId === batch.id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const columns = [{ label: "Date", width: 210 }, { label: "Code", width: 90 }, { label: "Lecture", width: 420 }, { label: "Status", width: 130 }];
  const rows = sorted.map((e) => [formatLongDate(e.date), e.topicCode || "—", e.topic, e.date === TODAY_ISO ? "Reminder sent" : e.date < TODAY_ISO ? "Completed" : "Scheduled"]);
  const canvas = drawTableCanvas({
    title: "IMS Gujarat", subtitle: `Batch: ${batch.name}  ·  Center: ${batch.center}  ·  Mentor: ${mentor?.name || ""}`,
    infoRows: [{ label: "Batch", value: batch.name }, { label: "Center", value: batch.center }, { label: "Mentor", value: mentor?.name || "" }, { label: "Timing", value: batch.timing }],
    columns, rows,
    rowColor: (i) => (sorted[i].type === "online" ? "#f0f9ff" : sorted[i].type === "exam" ? "#fef3c7" : (i % 2 === 0 ? "#ffffff" : "#f8fafc")),
  });
  downloadDataUrl(canvas.toDataURL("image/png"), `Schedule_${fileSafe(batch.name)}.png`);
}

function drawReportCanvas(title, subtitle, dimensionLabel, rows) {
  const columns = [{ label: dimensionLabel, width: 220 }, { label: "Present", width: 80 }, { label: "Absent", width: 80 }, { label: "Leave", width: 80 }, { label: "Total", width: 80 }, { label: "Attendance %", width: 120 }];
  const tableRows = rows.map((r) => [r.key, r.P, r.AB, r.L, r.total, `${r.pct}%`]);
  return drawTableCanvas({ title, subtitle, columns, rows: tableRows, headerGradient: ["#1e293b", "#4338ca"] });
}

/** Opens a print dialog pre-loaded with the canvas image; document.title is used by most browsers as the default "Save as PDF" filename. */
function printCanvasAsPDF(canvas, filename) {
  const dataUrl = canvas.toDataURL("image/png");
  const win = window.open("", "_blank");
  if (!win) { downloadDataUrl(dataUrl, filename.replace(/\.pdf$/i, ".png")); return; }
  win.document.write(`<!DOCTYPE html><html><head><title>${filename}</title><style>
    @page { margin: 24px; }
    body { margin: 0; display: flex; justify-content: center; font-family: sans-serif; }
    img { width: 100%; max-width: 900px; }
  </style></head><body><img src="${dataUrl}" /></body></html>`);
  win.document.close();
  const img = win.document.querySelector("img");
  const trigger = () => { win.focus(); win.print(); };
  if (img.complete) trigger(); else img.onload = trigger;
}

function ExportButton({ onExport, label, variant = "light" }) {
  const [busy, setBusy] = useState(false);
  async function handleClick() {
    setBusy(true);
    try { await onExport(); } finally { setBusy(false); }
  }
  const styles = variant === "dark"
    ? "bg-white/10 text-white hover:bg-white/20 border border-white/20"
    : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200";
  return (
    <button onClick={handleClick} disabled={busy} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-60 ${styles}`}>
      <Download size={13} /> {busy ? "Exporting…" : label}
    </button>
  );
}

const autoGrid = { display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" };

/* ============================= DATA CONTEXT ============================= */

const DataContext = createContext(null);
function useData() { return useContext(DataContext); }

function DataProvider({ children }) {
  const [students, setStudents] = useState(buildStudents);
  const [sessionLog, setSessionLog] = useState(INITIAL_SESSION_LOG);
  const [scheduleEntries, setScheduleEntries] = useState(INITIAL_SCHEDULE_ENTRIES);
  const [batchLog, setBatchLog] = useState([]);

  function recordAttendance(batchId, dateLabel, topic, statusMap, conductedBy) {
    setStudents((prev) => prev.map((s) => {
      if (s.batchId !== batchId) return s;
      const newEntry = { date: dateLabel, status: statusMap[s.id] || "P", topic, conductedBy, batchId };
      const existingIdx = s.history.findIndex((h) => h.date === dateLabel && h.batchId === batchId);
      const history = existingIdx >= 0
        ? s.history.map((h, i) => (i === existingIdx ? newEntry : h))
        : [...s.history, newEntry];
      return { ...s, history };
    }));
    const counts = { P: 0, AB: 0, L: 0 };
    Object.values(statusMap).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });
    const total = Object.keys(statusMap).length;
    setSessionLog((prev) => [{ id: `log${Date.now()}`, batchId, date: dateLabel, topic, conductedBy, P: counts.P, AB: counts.AB, L: counts.L, total }, ...prev]);
  }

  function upsertScheduleEntry(batchId, date, topicCode, topic, changedBy) {
    const batch = BATCHES.find((b) => b.id === batchId);
    const mentorId = batch?.mentorId;
    const time = deriveTimeFromBatchTiming(batch?.timing);
    setScheduleEntries((prev) => {
      const idx = prev.findIndex((e) => e.batchId === batchId && e.date === date);
      if (idx >= 0) {
        return prev.map((e, i) => (i === idx ? { ...e, topicCode, topic, mentorId, time, createdBy: changedBy } : e));
      }
      return [{ id: `sch${Date.now()}`, batchId, mentorId, date, time, topicCode, topic, type: "lecture", createdBy: changedBy }, ...prev];
    });
  }

  function deleteScheduleEntry(id) {
    setScheduleEntries((prev) => prev.filter((e) => e.id !== id));
  }

  function transferStudentBatch(student, newBatchId, changedBy, reason) {
    const fromBatchId = student.batchId;
    setStudents((prev) => prev.map((s) => (s.id === student.id ? { ...s, batchId: newBatchId } : s)));
    setBatchLog((prev) => [{ id: `bl${Date.now()}`, studentId: student.id, studentName: student.name, fromBatchId, toBatchId: newBatchId, changedBy, date: formatDateLabel(TODAY_ISO), reason }, ...prev]);
  }

  return (
    <DataContext.Provider value={{ students, batches: BATCHES, mentors: MENTORS, operations: OPERATIONS, sessionLog, scheduleEntries, batchLog, recordAttendance, upsertScheduleEntry, deleteScheduleEntry, transferStudentBatch }}>
      {children}
    </DataContext.Provider>
  );
}

/* ============================= UI ATOMS ============================= */

function IMSLogo({ height = 40 }) {
  return <img src={IMS_LOGO} alt="IMS" style={{ height, width: "auto" }} className="object-contain" />;
}

function RiskGauge({ percent, size = 76 }) {
  const radius = (size - 10) / 2;
  const circumference = Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;
  const color = clamped >= 85 ? "#059669" : clamped >= 75 ? "#f59e0b" : "#e11d48";
  return (
    <div className="relative" style={{ width: size, height: size / 2 + 12 }}>
      <svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
        <path d={`M 5 ${size / 2 + 5} A ${radius} ${radius} 0 0 1 ${size - 5} ${size / 2 + 5}`} fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
        <path d={`M 5 ${size / 2 + 5} A ${radius} ${radius} 0 0 1 ${size - 5} ${size / 2 + 5}`} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 0.6s ease" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-0.5">
        <span className="font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: size * 0.19 }}>{clamped}%</span>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, tone = "indigo", sub }) {
  const tones = { indigo: "bg-indigo-50 text-indigo-700", emerald: "bg-emerald-50 text-emerald-700", rose: "bg-rose-50 text-rose-700", amber: "bg-amber-50 text-amber-700", slate: "bg-slate-100 text-slate-700" };
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start justify-between shadow-sm">
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{label}</p>
        <p className="text-4xl font-bold text-slate-900 mt-2.5" style={{ fontFamily: "'Sora', sans-serif" }}>{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-1.5">{sub}</p>}
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tones[tone]}`}><Icon size={22} /></div>
    </div>
  );
}

function Badge({ level }) {
  const c = riskColor(level);
  const label = level === "critical" ? "Critical" : level === "watch" ? "Watch" : "On track";
  return <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text} ring-1 ${c.ring}`}><span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />{label}</span>;
}

function StatusChip({ status, size = "sm" }) {
  const meta = STATUS_META[status] || STATUS_META.AB;
  const dim = size === "sm" ? "w-8 h-8 text-[11px]" : "w-10 h-10 text-xs";
  return <span className={`inline-flex items-center justify-center rounded-lg font-bold ${meta.bg} ${meta.text} ${dim}`}>{meta.short}</span>;
}

function WhatsAppButton({ phone, message, label = "Notify parent", compact = false }) {
  return (
    <a href={waLink(phone, message)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors ${compact ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-sm"}`}>
      <MessageCircle size={compact ? 13 : 15} />{label}
    </a>
  );
}

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm">
      <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
      <p className="text-sm">{message}</p>
      <button onClick={onClose}><X size={15} className="text-slate-400 hover:text-white" /></button>
    </div>
  );
}

function NotificationBell({ user }) {
  const { scheduleEntries } = useData();
  const [open, setOpen] = useState(false);
  const todays = scheduleEntries.filter((e) => e.date === TODAY_ISO && e.mentorId === user.id).sort((a, b) => a.time.localeCompare(b.time));

  return (
    <>
      <button onClick={() => setOpen((o) => !o)} className="relative p-2 rounded-lg hover:bg-slate-800 text-slate-300">
        <Bell size={18} />
        {todays.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">{todays.length}</span>}
      </button>
      {open && (
        <div className="absolute inset-x-6 top-24 z-50 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today's classes</p>
            <button onClick={() => setOpen(false)}><X size={14} className="text-slate-400" /></button>
          </div>
          {todays.length === 0 && <p className="text-sm text-slate-400">No classes scheduled for you today.</p>}
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {todays.map((e) => (
              <div key={e.id} className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-800">{batchOf(e.batchId)?.name}</p>
                  <span className="text-xs font-medium text-indigo-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{to12Hour(e.time)}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{e.topic}</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-2"><Bell size={9} /> Reminder sent 1 hr before</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* ============================= SCHEDULE SHEET (matches the ops spreadsheet format) ============================= */

function ScheduleSheetTable({ entries, showBatchColumn = false }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-900 text-white text-left">
            <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</th>
            {showBatchColumn && <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</th>}
            <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic Code</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase">Lecture</th>
            <th className="px-4 py-3 text-xs font-semibold uppercase whitespace-nowrap">Status</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => {
            const rowBg = e.type === "online" ? "bg-sky-50" : e.type === "exam" ? "bg-amber-100" : "bg-white";
            return (
              <tr key={e.id} className={`${rowBg} border-b border-slate-100`}>
                <td className="px-4 py-2.5 font-medium text-slate-700 whitespace-nowrap">{formatLongDate(e.date)}</td>
                {showBatchColumn && <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap">{batchOf(e.batchId)?.name}</td>}
                <td className="px-4 py-2.5 text-slate-600 font-medium whitespace-nowrap" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{e.topicCode || "—"}</td>
                <td className="px-4 py-2.5 text-slate-800">{e.topic}</td>
                <td className="px-4 py-2.5 whitespace-nowrap">
                  {e.date === TODAY_ISO ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full"><Bell size={9} /> Reminder sent</span>
                  ) : e.date < TODAY_ISO ? (
                    <span className="inline-block text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Completed</span>
                  ) : (
                    <span className="inline-block text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">Scheduled</span>
                  )}
                </td>
              </tr>
            );
          })}
          {!entries.length && <tr><td colSpan={showBatchColumn ? 5 : 4} className="px-4 py-8 text-center text-sm text-slate-400">No sessions scheduled.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

function BatchScheduleSheet({ batch, entries }) {
  if (!batch) return null;
  const sorted = entries.filter((e) => e.batchId === batch.id).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const mentor = mentorOf(batch.id);
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
      <div className="px-6 py-4 flex items-center justify-between gap-3 text-white" style={{ background: "linear-gradient(90deg, #ea580c, #f59e0b)" }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-white rounded-lg p-1.5 shrink-0"><IMSLogo height={26} /></div>
          <div className="min-w-0">
            <p className="font-bold" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat</p>
            <p className="text-xs text-orange-50">Portal: myimsv3.imsindia.com</p>
          </div>
        </div>
        <ExportButton variant="dark" label="Export as Image" onExport={() => exportBatchScheduleImage(batch, entries)} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50">
        <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.name}</p></div>
        <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Center</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.center}</p></div>
        <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Mentor</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{mentor?.name}</p></div>
        <div className="px-4 py-3"><p className="text-[10px] font-semibold text-slate-400 uppercase" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Timing</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{batch.timing}</p></div>
      </div>
      <ScheduleSheetTable entries={sorted} />
    </div>
  );
}

/* ============================= CALENDAR + EXCEL IMPORT (Ops-maintained schedule) ============================= */

function ScheduleCalendar({ entries, month, onMonthChange, selectedDate, onSelectDate }) {
  const first = new Date(month.year, month.month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(month.year, month.month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const countByDate = {};
  entries.forEach((e) => { countByDate[e.date] = (countByDate[e.date] || 0) + 1; });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => onMonthChange(-1)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><ChevronLeft size={16} /></button>
        <p className="text-sm font-semibold text-slate-800" style={{ fontFamily: "'Sora', sans-serif" }}>{first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
        <button onClick={() => onMonthChange(1)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><ChevronRight size={16} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-400 uppercase mb-1.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <div key={d}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const iso = isoFromDate(new Date(month.year, month.month, day));
          const count = countByDate[iso] || 0;
          const isToday = iso === TODAY_ISO;
          const isSelected = iso === selectedDate;
          return (
            <button key={i} onClick={() => onSelectDate(iso)}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 text-sm transition-colors ${isSelected ? "bg-indigo-600 text-white" : isToday ? "bg-indigo-50 text-indigo-700 font-semibold ring-1 ring-indigo-200" : count ? "hover:bg-slate-50 text-slate-700" : "text-slate-300 hover:bg-slate-50"}`}>
              <span>{day}</span>
              {count > 0 && <span className={`text-[9px] font-bold px-1 rounded-full ${isSelected ? "bg-white/25 text-white" : "bg-indigo-100 text-indigo-700"}`}>{count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DaySchedulePanel({ date, entries, showBatchColumn = true }) {
  const dayEntries = entries.filter((e) => e.date === date).sort((a, b) => a.time.localeCompare(b.time));
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
      <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
        <div>
          <p className="font-semibold" style={{ fontFamily: "'Sora', sans-serif" }}>{formatLongDate(date)}</p>
          <p className="text-xs text-slate-400 mt-0.5">{dayEntries.length} class{dayEntries.length !== 1 ? "es" : ""} scheduled</p>
        </div>
        {date === TODAY_ISO && <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300 bg-emerald-900/40 px-2 py-1 rounded-full"><Bell size={10} /> Today</span>}
      </div>
      <ScheduleSheetTable entries={dayEntries} showBatchColumn={showBatchColumn} />
    </div>
  );
}

/* ============================= LOGIN ============================= */

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function tryLogin(u, p) {
    if (u === ADMIN.username && p === ADMIN.password) return onLogin(ADMIN);
    const op = OPERATIONS.find((o) => o.username === u && o.password === p);
    if (op) return onLogin(op);
    const mentor = MENTORS.find((m) => m.username === u && m.password === p);
    if (mentor) return onLogin(mentor);
    setError("Invalid username or password.");
  }

  return (
    <div className="min-h-screen w-full flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`}</style>

      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #3730a3 0%, #4f46e5 45%, #818cf8 100%)" }}>
        <div className="bg-white rounded-2xl p-3.5 w-fit"><IMSLogo height={48} /></div>
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-5" style={{ fontFamily: "'Sora', sans-serif" }}>Attendance &amp; analytics,<br />built for every classroom.</h1>
          <p className="text-indigo-100 text-lg max-w-md leading-relaxed">One platform for mentors, operations, and admin — build schedules, mark attendance, and catch at-risk students before it's too late.</p>
        </div>
        <p className="text-indigo-200 text-sm">Trusted for Success · IMS Gujarat</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-16 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex flex-col items-center mb-8">
            <IMSLogo height={56} />
            <p className="text-sm font-semibold text-slate-500 mt-2">Trusted for Success</p>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-1.5" style={{ fontFamily: "'Sora', sans-serif" }}>Mentor, Ops &amp; Admin Portal</h1>
          <p className="text-sm text-slate-500 mb-8">Sign in to manage schedules, attendance &amp; analytics.</p>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" className="mt-1.5 mb-5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" onKeyDown={(e) => e.key === "Enter" && tryLogin(username, password)} className="mt-1.5 mb-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            {error && <p className="text-xs text-rose-600 mb-2">{error}</p>}
            <button onClick={() => tryLogin(username, password)} className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-sm transition-colors">Login</button>
          </div>

          <div className="mt-7">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Demo accounts</p>
            <div className="grid sm:grid-cols-2 gap-2">
              <button onClick={() => tryLogin("admin", "admin123")} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
                {ADMIN.name} <span className="text-xs text-indigo-600 font-medium">Admin</span>
              </button>
              {OPERATIONS.map((o) => (
                <button key={o.id} onClick={() => tryLogin(o.username, o.password)} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
                  {o.name} <span className="text-xs text-violet-600 font-medium">Ops</span>
                </button>
              ))}
              {MENTORS.map((m) => (
                <button key={m.id} onClick={() => tryLogin(m.username, m.password)} className="text-left text-sm px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 flex items-center justify-between">
                  {m.name} <span className="text-xs text-slate-400 font-medium">Mentor · {m.subject}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================= SIDEBAR ============================= */

function Sidebar({ user, view, setView, onLogout }) {
  const mentorNav = [
    { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { key: "batches", label: "My Batches", icon: BookOpen },
    { key: "take-attendance", label: "Take Attendance", icon: ClipboardCheck },
    { key: "schedule", label: "Schedule", icon: CalendarClock },
    { key: "atrisk", label: "At-Risk Students", icon: AlertTriangle },
  ];
  const adminNav = [
    { key: "dashboard", label: "Institute Overview", icon: LayoutGrid },
    { key: "batches", label: "All Batches", icon: BookOpen },
    { key: "reports", label: "Reports", icon: BarChart3 },
    { key: "mentors", label: "Mentors", icon: Users },
    { key: "atrisk", label: "At-Risk Students", icon: AlertTriangle },
    { key: "broadcast", label: "Broadcast", icon: Megaphone },
  ];
  const opsNav = [
    { key: "dashboard", label: "Overview", icon: LayoutGrid },
    { key: "schedule-builder", label: "Schedule Builder", icon: CalendarPlus },
    { key: "take-attendance", label: "Take Attendance", icon: ClipboardCheck },
    { key: "batch-transfer", label: "Batch Transfer", icon: ArrowLeftRight },
    { key: "batches", label: "All Batches", icon: BookOpen },
    { key: "mentors", label: "Mentors", icon: Users },
  ];
  const nav = user.role === "admin" ? adminNav : user.role === "operations" ? opsNav : mentorNav;
  const roleLabel = user.role === "admin" ? "Administrator" : user.role === "operations" ? user.title || "Operations Team" : user.subject + " Mentor";

  return (
    <div className="w-72 shrink-0 h-screen sticky top-0 bg-slate-900 text-slate-300 flex flex-col">
      <div className="px-6 py-6 flex items-center justify-between border-b border-slate-800 relative">
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-white rounded-lg p-1.5 shrink-0"><IMSLogo height={26} /></div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold leading-tight" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat</p>
            <p className="text-[11px] text-slate-500 leading-tight">Mentor CRM</p>
          </div>
        </div>
        {user.role === "mentor" && <NotificationBell user={user} />}
      </div>

      <div className="flex-1 px-3 py-5 flex flex-col gap-1 overflow-y-auto">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = view === item.key;
          return (
            <button key={item.key} onClick={() => setView(item.key)} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${active ? "bg-indigo-600 text-white" : "hover:bg-slate-800 text-slate-300"}`}>
              <Icon size={18} />{item.label}
            </button>
          );
        })}
      </div>

      <div className="px-3 py-5 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-semibold shrink-0">
            {user.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{roleLabel}</p>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut size={18} /> Log out
        </button>
      </div>
    </div>
  );
}

/* ============================= STUDENT DRAWER / TABLE ============================= */

function StudentDrawer({ student, onClose }) {
  if (!student) return null;
  const risk = riskInfo(student);
  const c = riskColor(risk.level);
  const b = batchOf(student.batchId);
  const msg = `Dear Parent, this is regarding ${student.name} (Roll No. ${student.rollNo}) from ${b?.name}. We wanted to inform you about their recent attendance/performance. Please contact the mentor for details. - IMS Gujarat`;
  const recent = student.history.slice(-7);
  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto">
        <div className="p-6 border-b border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{student.rollNo}</p>
            <h2 className="text-xl font-bold text-slate-900 mt-1" style={{ fontFamily: "'Sora', sans-serif" }}>{student.name}</h2>
            <p className="text-sm text-slate-500 mt-0.5">{b?.name} · {b?.subject}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} /></button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <RiskGauge percent={risk.pct} size={90} />
            <div><Badge level={risk.level} /><p className="text-sm text-slate-500 mt-2">Overall attendance</p></div>
          </div>

          {risk.reasons.length > 0 && (
            <div className={`rounded-xl p-4 ${c.bg} ring-1 ${c.ring}`}>
              <p className={`text-sm font-semibold ${c.text} mb-1.5 flex items-center gap-1.5`}><AlertTriangle size={14} /> Risk factors</p>
              <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">{risk.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Recent sessions</p>
            <div className="flex gap-1.5">
              {recent.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <StatusChip status={h.status} />
                  <span className="text-[9px] text-slate-400">{h.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-3.5"><p className="text-xs text-slate-500">Test score</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{student.marks}%</p></div>
            <div className="rounded-xl border border-slate-200 p-3.5"><p className="text-xs text-slate-500">Sessions logged</p><p className="text-sm font-semibold text-slate-800 mt-0.5">{student.history.length}</p></div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Contact</p>
            <p className="text-sm text-slate-600">Student: +91 {student.phone}</p>
            <p className="text-sm text-slate-600 mb-3">Parent: +91 {student.parentPhone}</p>
            <WhatsAppButton phone={student.parentPhone} message={msg} label="Message parent on WhatsApp" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentTable({ students, onSelect }) {
  const [query, setQuery] = useState("");
  const filtered = students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.rollNo.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center gap-2">
        <Search size={16} className="text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search student by name or roll no." className="text-sm w-full focus:outline-none placeholder:text-slate-400" />
        <span className="text-xs text-slate-400 shrink-0">{filtered.length} students</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-400 border-b border-slate-100" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
              <th className="px-5 py-3 font-medium text-xs uppercase">Student</th>
              <th className="px-5 py-3 font-medium text-xs uppercase">Phone</th>
              <th className="px-5 py-3 font-medium text-xs uppercase">Attendance</th>
              <th className="px-5 py-3 font-medium text-xs uppercase">Marks</th>
              <th className="px-5 py-3 font-medium text-xs uppercase">Last session</th>
              <th className="px-5 py-3 font-medium text-xs uppercase">Status</th>
              <th className="px-5 py-3 font-medium text-xs uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => {
              const risk = riskInfo(s);
              const lastStatus = s.history[s.history.length - 1]?.status;
              const msg = `Dear Parent, we noticed ${s.name} (Roll No. ${s.rollNo}) was marked ${STATUS_META[lastStatus]?.label.toLowerCase()} in a recent session at IMS Gujarat. Kindly confirm and let us know if support is needed. - IMS Gujarat`;
              return (
                <tr key={s.id} onClick={() => onSelect(s)} className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors">
                  <td className="px-5 py-3.5"><p className="font-medium text-slate-800">{s.name}</p><p className="text-xs text-slate-400">{s.rollNo}</p></td>
                  <td className="px-5 py-3.5 text-slate-500">+91 {s.phone}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div className={`h-full rounded-full ${risk.pct >= 85 ? "bg-emerald-500" : risk.pct >= 75 ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${risk.pct}%` }} />
                      </div>
                      <span className="text-xs text-slate-500" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{risk.pct}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{s.marks}%</td>
                  <td className="px-5 py-3.5">{lastStatus && <StatusChip status={lastStatus} />}</td>
                  <td className="px-5 py-3.5"><Badge level={risk.level} /></td>
                  <td className="px-5 py-3.5 text-right"><WhatsAppButton phone={s.parentPhone} message={msg} compact label="Notify" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================= BATCHES ============================= */

function BatchCard({ batch, students, onClick }) {
  const list = studentsInBatch(students, batch.id);
  const avg = avgAttendanceOfBatch(students, batch.id);
  const risky = list.filter((s) => riskInfo(s).level !== "safe").length;
  return (
    <button onClick={onClick} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all w-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-semibold text-slate-900 text-lg" style={{ fontFamily: "'Sora', sans-serif" }}>{batch.name}</p>
          <p className="text-sm text-slate-400 mt-1">{batch.subject} · {batch.room}</p>
        </div>
        <RiskGauge percent={avg} size={66} />
      </div>
      <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-50">
        <span className="flex items-center gap-1.5"><Users size={14} /> {list.length} students</span>
        {risky > 0 && <span className="flex items-center gap-1.5 text-rose-600 font-medium"><AlertTriangle size={14} /> {risky} at risk</span>}
      </div>
    </button>
  );
}

function BatchesView({ user, setActiveBatch, allBatches = false }) {
  const { students, batches } = useData();
  const list = allBatches ? batches : batches.filter((b) => b.mentorId === user.id);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{allBatches ? "All Batches" : "My Batches"}</h1>
      <div style={autoGrid}>
        {list.map((b) => (
          <div key={b.id}>
            <BatchCard batch={b} students={students} onClick={() => setActiveBatch(b.id)} />
            {allBatches && <p className="text-xs text-slate-400 mt-2 px-1">Mentor: {mentorOf(b.id)?.name}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function BatchDetailView({ batchId, setView, prevView, onSelectStudent }) {
  const { students, sessionLog, scheduleEntries } = useData();
  const batch = batchOf(batchId);
  if (!batch) return null;
  const list = studentsInBatch(students, batchId);
  const mentor = mentorOf(batchId);
  const logs = sessionLog.filter((l) => l.batchId === batchId).slice(0, 6);

  return (
    <div className="space-y-6">
      <button onClick={() => setView(prevView)} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800"><ArrowLeft size={15} /> Back</button>
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{batch.name}</h1>
          <p className="text-sm text-slate-500 mt-1.5">{batch.subject} · {batch.timing} · {batch.room} · Mentor: {mentor?.name}</p>
        </div>
        <RiskGauge percent={avgAttendanceOfBatch(students, batchId)} size={84} />
      </div>

      <StudentTable students={list} onSelect={onSelectStudent} />

      <div>
        <p className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>Class schedule</p>
        <BatchScheduleSheet batch={batch} entries={scheduleEntries} />
      </div>

      {logs.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance taken</p>
          <div className="space-y-2.5">
            {logs.map((l) => (
              <div key={l.id} className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-100 p-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{l.topic}</p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1"><UserCog size={12} /> {l.conductedBy} · {l.date}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg">{l.P} P</span>
                  <span className="text-xs font-medium text-rose-700 bg-rose-50 px-2 py-1 rounded-lg">{l.AB} AB</span>
                  <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded-lg">{l.L} L</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================= TAKE ATTENDANCE (schedule-gated) ============================= */

function TakeAttendanceView({ user, onSubmitted }) {
  const { students, scheduleEntries, recordAttendance } = useData();
  const isOps = user.role === "operations";
  const statusOptions = isOps ? ["P", "AB", "L"] : ["P", "AB"];
  const [date, setDate] = useState(TODAY_ISO);
  const todaysEntries = isOps ? scheduleEntries.filter((e) => e.date === date) : scheduleEntries.filter((e) => e.date === date && e.mentorId === user.id);
  const [batchId, setBatchId] = useState(todaysEntries[0]?.batchId || "");

  useEffect(() => {
    const entries = isOps ? scheduleEntries.filter((e) => e.date === date) : scheduleEntries.filter((e) => e.date === date && e.mentorId === user.id);
    setBatchId(entries[0]?.batchId || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const scheduleEntry = todaysEntries.find((e) => e.batchId === batchId);
  const roster = batchId ? studentsInBatch(students, batchId) : [];
  const [topic, setTopic] = useState("");
  const [statusMap, setStatusMap] = useState({});

  useEffect(() => {
    setStatusMap(Object.fromEntries(roster.map((s) => [s.id, "P"])));
    setTopic(scheduleEntry?.topic || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batchId, date]);

  function setStatus(id, status) { setStatusMap((prev) => ({ ...prev, [id]: status })); }
  function markAll(status) { setStatusMap(Object.fromEntries(roster.map((s) => [s.id, status]))); }

  const counts = { P: 0, AB: 0, L: 0 };
  Object.values(statusMap).forEach((v) => { counts[v] = (counts[v] || 0) + 1; });

  function submit() {
    recordAttendance(batchId, formatDateLabel(date), topic.trim() || "Regular lecture", statusMap, user.name);
    onSubmitted(`Attendance recorded for ${batchOf(batchId)?.name} on ${formatDateLabel(date)} — ${counts.P} present, ${counts.AB} absent, ${counts.L} on leave.`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><ClipboardCheck size={26} className="text-indigo-600" /> Take Attendance</h1>
        <p className="text-sm text-slate-500 mt-1.5">
          {isOps
            ? "As Operations you can mark Present, Absent, or Leave for any scheduled class — mentors can only mark Present/Absent."
            : "You can only take attendance for a batch that Operations has scheduled for you on that date. Marking a student on Leave is handled by the Operations team."}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{isOps ? "Scheduled class" : "Scheduled batch"}</label>
            <select value={batchId} onChange={(e) => setBatchId(e.target.value)} disabled={!todaysEntries.length} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-400">
              {todaysEntries.length === 0 && <option value="">No class scheduled</option>}
              {todaysEntries.map((e) => <option key={e.id} value={e.batchId}>{batchOf(e.batchId)?.name} · {to12Hour(e.time)}{isOps ? ` · ${mentorOf(e.batchId)?.name}` : ""}</option>)}
            </select>
          </div>
        </div>

        {!todaysEntries.length ? (
          <div className="rounded-xl bg-amber-50 ring-1 ring-amber-200 p-5 flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-800">{isOps ? `No classes are scheduled on ${formatFullDate(date)} yet.` : `No class scheduled for you on ${formatFullDate(date)}.`}</p>
              <p className="text-sm text-amber-700 mt-0.5">{isOps ? "Add one from Schedule Builder first." : "Ask the Operations team to add it to the schedule — attendance unlocks automatically once it's on the calendar."}</p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic / chapter covered</label>
                <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Thermodynamics — Chapter 4 revision" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              {scheduleEntry?.topicCode && (
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic code (from schedule)</label>
                  <div className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{scheduleEntry.topicCode}</div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 flex-wrap gap-3">
              <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>{counts.P} present · {counts.AB} absent{isOps ? ` · ${counts.L} leave` : ""} — of {roster.length}</p>
              <div className="flex gap-2">
                <button onClick={() => markAll("P")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100">All Present</button>
                <button onClick={() => markAll("AB")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100">All Absent</button>
                {isOps && <button onClick={() => markAll("L")} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100">All Leave</button>}
              </div>
            </div>

            <div style={{ ...autoGrid, gap: "0.625rem", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }} className="max-h-[28rem] overflow-y-auto pr-1">
              {roster.map((s) => (
                <div key={s.id} className="flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 bg-white">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{s.name}</p>
                    <p className="text-xs text-slate-400">{s.rollNo}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {statusOptions.map((opt) => (
                      <button key={opt} type="button" onClick={() => setStatus(s.id, opt)}
                        className={`w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center border transition-colors ${statusMap[s.id] === opt ? `${STATUS_META[opt].solid} text-white border-transparent` : "bg-white border-slate-200 text-slate-400 hover:bg-slate-50"}`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button onClick={submit} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
              <Send size={15} /> Submit attendance
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================= SCHEDULE BUILDER (Operations) ============================= */

function ScheduleBuilderView({ user, onSubmitted }) {
  const { batches, scheduleEntries, upsertScheduleEntry, deleteScheduleEntry } = useData();
  const [batchId, setBatchId] = useState(batches[0].id);
  const todayDate = new Date(TODAY_ISO + "T00:00:00");
  const [calMonth, setCalMonth] = useState({ year: todayDate.getFullYear(), month: todayDate.getMonth() });
  const [selectedDate, setSelectedDate] = useState(TODAY_ISO);
  const [topicCode, setTopicCode] = useState("");
  const [lecture, setLecture] = useState("");

  const batchEntries = scheduleEntries.filter((e) => e.batchId === batchId);
  const existing = batchEntries.find((e) => e.date === selectedDate);

  useEffect(() => {
    setTopicCode(existing?.topicCode || "");
    setLecture(existing?.topic || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batchId, selectedDate]);

  function changeMonth(delta) {
    setCalMonth((prev) => {
      let m = prev.month + delta, y = prev.year;
      if (m < 0) { m = 11; y -= 1; }
      if (m > 11) { m = 0; y += 1; }
      return { year: y, month: m };
    });
  }

  function save() {
    if (!lecture.trim()) return;
    upsertScheduleEntry(batchId, selectedDate, topicCode.trim(), lecture.trim(), user.name);
    onSubmitted(`Saved ${batchOf(batchId)?.name}'s session for ${formatLongDate(selectedDate)}.`);
  }

  function remove() {
    if (!existing) return;
    deleteScheduleEntry(existing.id);
    setTopicCode(""); setLecture("");
    onSubmitted(`Removed the session on ${formatLongDate(selectedDate)} for ${batchOf(batchId)?.name}.`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><CalendarPlus size={26} className="text-indigo-600" /> Schedule Builder</h1>
        <p className="text-sm text-slate-500 mt-1.5">Pick a batch, select a date on the calendar, and add what's being taught — mentors see it instantly on their own schedule, and it's what unlocks attendance for that date.</p>
      </div>

      <div className="max-w-sm">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Batch</label>
        <select value={batchId} onChange={(e) => setBatchId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {batches.map((b) => <option key={b.id} value={b.id}>{b.name} · {b.subject} · {mentorOf(b.id)?.name}</option>)}
        </select>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <ScheduleCalendar entries={batchEntries} month={calMonth} onMonthChange={changeMonth} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 h-fit">
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Session date</p>
            <p className="text-lg font-semibold text-slate-900 mt-0.5" style={{ fontFamily: "'Sora', sans-serif" }}>{formatLongDate(selectedDate)}</p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Topic Code</label>
            <input value={topicCode} onChange={(e) => setTopicCode(e.target.value)} placeholder="e.g. QA 4.8" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Lecture</label>
            <input value={lecture} onChange={(e) => setLecture(e.target.value)} placeholder="e.g. Applications of P&C and Probability" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div className="flex gap-2 pt-1">
            <button onClick={save} disabled={!lecture.trim()} className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
              <CalendarPlus size={15} /> {existing ? "Update session" : "Add session"}
            </button>
            {existing && (
              <button onClick={remove} className="flex items-center justify-center gap-1.5 px-4 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-sm font-medium transition-colors">
                <Trash2 size={14} /> Remove
              </button>
            )}
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-700 mb-3" style={{ fontFamily: "'Sora', sans-serif" }}>Full schedule — {batchOf(batchId)?.name}</p>
        <BatchScheduleSheet batch={batchOf(batchId)} entries={scheduleEntries} />
      </div>
    </div>
  );
}

/* ============================= BATCH TRANSFER (Operations) ============================= */

function BatchTransferView({ user, onSubmitted }) {
  const { students, batches, batchLog, transferStudentBatch } = useData();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [newBatchId, setNewBatchId] = useState("");
  const [reason, setReason] = useState("");

  const results = query.trim().length > 1 && !selectedId
    ? students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.rollNo.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : [];
  const selected = students.find((s) => s.id === selectedId);

  function submit() {
    if (!selected || !newBatchId) return;
    const fromName = batchOf(selected.batchId)?.name;
    const toName = batchOf(newBatchId)?.name;
    transferStudentBatch(selected, newBatchId, user.name, reason.trim() || "Not specified");
    onSubmitted(`${selected.name} moved from ${fromName} to ${toName}. Past attendance stays recorded under ${fromName}.`);
    setSelectedId(null); setQuery(""); setNewBatchId(""); setReason("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><ArrowLeftRight size={26} className="text-indigo-600" /> Batch Transfer</h1>
        <p className="text-sm text-slate-500 mt-1.5">Move a student to a different batch. Their attendance history before the move stays attributed to the old batch — nothing is rewritten.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 h-fit">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Search student</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-slate-300 px-3.5 py-2.5">
              <Search size={15} className="text-slate-400 shrink-0" />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setSelectedId(null); }} placeholder="Name or roll no." className="text-sm w-full focus:outline-none" />
            </div>
            {!!results.length && (
              <div className="mt-2 rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                {results.map((s) => (
                  <button key={s.id} onClick={() => { setSelectedId(s.id); setQuery(s.name); }} className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 text-sm flex items-center justify-between">
                    <span className="font-medium text-slate-800">{s.name}</span>
                    <span className="text-xs text-slate-400">{s.rollNo} · {batchOf(s.batchId)?.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {selected && (
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-800">{selected.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{selected.rollNo} · Currently in {batchOf(selected.batchId)?.name}</p>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Move to batch</label>
            <select value={newBatchId} onChange={(e) => setNewBatchId(e.target.value)} disabled={!selected} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-400">
              <option value="">Select new batch</option>
              {batches.filter((b) => b.id !== selected?.batchId).map((b) => <option key={b.id} value={b.id}>{b.name} · {b.subject}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Reason (optional)</label>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="e.g. Timing conflict, parent request" className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
          </div>

          <button onClick={submit} disabled={!selected || !newBatchId} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
            <ArrowLeftRight size={15} /> Transfer batch
          </button>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Batch change log</p>
          {!batchLog.length && <p className="text-sm text-slate-400">No batch changes yet.</p>}
          <div className="space-y-2.5 max-h-[34rem] overflow-y-auto pr-1">
            {batchLog.map((l) => (
              <div key={l.id} className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                <p className="text-sm font-medium text-slate-800">{l.studentName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{batchOf(l.fromBatchId)?.name} → {batchOf(l.toBatchId)?.name}</p>
                <p className="text-xs text-slate-400 mt-1">By {l.changedBy} · {l.date}{l.reason ? ` · ${l.reason}` : ""}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================= SCHEDULE (Mentor view) ============================= */

function ScheduleView({ user }) {
  const { scheduleEntries } = useData();
  const mine = scheduleEntries.filter((e) => e.mentorId === user.id);
  const sessions = SESSIONS[user.id] || [];
  const todayDate = new Date(TODAY_ISO + "T00:00:00");
  const [calMonth, setCalMonth] = useState({ year: todayDate.getFullYear(), month: todayDate.getMonth() });
  const [selectedDate, setSelectedDate] = useState(TODAY_ISO);

  function changeMonth(delta) {
    setCalMonth((prev) => {
      let m = prev.month + delta, y = prev.year;
      if (m < 0) { m = 11; y -= 1; }
      if (m > 11) { m = 0; y += 1; }
      return { year: y, month: m };
    });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Schedule</h1>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <ScheduleCalendar entries={mine} month={calMonth} onMonthChange={changeMonth} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
        </div>
        <div className="lg:col-span-3">
          <DaySchedulePanel date={selectedDate} entries={mine} showBatchColumn />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Upcoming mentoring sessions</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {sessions.map((s, i) => (
            <div key={i} className="rounded-xl border border-slate-100 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0"><Clock size={16} /></div>
              <div><p className="text-sm font-medium text-slate-800">{s.student}</p><p className="text-xs text-slate-400">{s.date} · {s.time}</p><p className="text-xs text-slate-500 mt-1">{s.purpose}</p></div>
            </div>
          ))}
          {!sessions.length && <p className="text-sm text-slate-400">No sessions scheduled.</p>}
        </div>
      </div>
    </div>
  );
}

/* ============================= AT-RISK ============================= */

function AtRiskView({ user, onSelectStudent }) {
  const { students } = useData();
  const pool = user.role === "admin" || user.role === "operations" ? students : students.filter((s) => batchOf(s.batchId)?.mentorId === user.id);
  const flagged = pool.map((s) => ({ s, risk: riskInfo(s) })).filter((x) => x.risk.level !== "safe")
    .sort((a, b) => (a.risk.level === "critical" ? -1 : 1) - (b.risk.level === "critical" ? -1 : 1));
  const critical = flagged.filter((x) => x.risk.level === "critical").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><Radio size={24} className="text-rose-500" /> Potential At-Risk Students</h1>
        <p className="text-sm text-slate-500 mt-1.5">Flagged automatically from attendance and test performance patterns.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        <StatCard label="Total Flagged" value={flagged.length} icon={AlertTriangle} tone="amber" />
        <StatCard label="Critical" value={critical} icon={AlertTriangle} tone="rose" />
        <StatCard label="Watch List" value={flagged.length - critical} icon={AlertTriangle} tone="indigo" />
      </div>
      <div className="grid gap-3">
        {flagged.map(({ s, risk }) => {
          const b = batchOf(s.batchId);
          const c = riskColor(risk.level);
          const msg = `Dear Parent, this is regarding ${s.name} (Roll No. ${s.rollNo}) from ${b?.name} at IMS Gujarat. We've noticed some concerns (${risk.reasons.join(", ")}) and would like to discuss support options. Please reach out at your convenience. - IMS Gujarat`;
          return (
            <div key={s.id} onClick={() => onSelectStudent(s)} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4 hover:shadow-md cursor-pointer transition-shadow">
              <RiskGauge percent={risk.pct} size={64} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap"><p className="font-medium text-slate-800">{s.name}</p><Badge level={risk.level} /></div>
                <p className="text-xs text-slate-400 mt-0.5">{b?.name} · Mentor: {mentorOf(s.batchId)?.name}</p>
                <p className={`text-xs mt-1 ${c.text}`}>{risk.reasons.join(" · ")}</p>
              </div>
              <WhatsAppButton phone={s.parentPhone} message={msg} label="Contact parent" />
            </div>
          );
        })}
        {!flagged.length && <p className="text-sm text-slate-400">No students currently flagged. 🎉</p>}
      </div>
    </div>
  );
}

/* ============================= DASHBOARDS ============================= */

function MentorDashboard({ user, setView, setActiveBatch }) {
  const { students, batches, sessionLog, scheduleEntries } = useData();
  const myBatches = batches.filter((b) => b.mentorId === user.id);
  const myStudents = students.filter((s) => myBatches.some((b) => b.id === s.batchId));
  const atRisk = myStudents.filter((s) => riskInfo(s).level !== "safe").length;
  const avgAttendance = Math.round(myStudents.reduce((a, s) => a + computeAttendance(s.history), 0) / myStudents.length);
  const chartData = myBatches.map((b) => ({ name: b.name, attendance: avgAttendanceOfBatch(students, b.id) }));
  const recentLogs = sessionLog.filter((l) => myBatches.some((b) => b.id === l.batchId)).slice(0, 5);
  const todaysClasses = scheduleEntries.filter((e) => e.date === TODAY_ISO && e.mentorId === user.id).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Good day, {user.name.split(" ")[0]} 👋</h1>
          <p className="text-sm text-slate-500 mt-1.5">Here's how your batches are doing.</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today</p>
          <p className="text-sm font-medium text-slate-700">Wed, 8 Jul 2026 · {todaysClasses} class{todaysClasses !== 1 ? "es" : ""} scheduled</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard label="My Students" value={myStudents.length} icon={GraduationCap} tone="indigo" sub={`Across ${myBatches.length} batches`} />
        <StatCard label="Classes Today" value={todaysClasses} icon={CalendarClock} tone="emerald" sub="Set by Operations" />
        <StatCard label="Avg. Attendance" value={`${avgAttendance}%`} icon={TrendingUp} tone="amber" />
        <StatCard label="At-Risk Students" value={atRisk} icon={AlertTriangle} tone="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Batch-wise attendance</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "#f8fafc" }} />
              <Bar dataKey="attendance" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={44} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance activity</p>
          <div className="space-y-3">
            {recentLogs.map((l) => (
              <div key={l.id} className="flex items-start gap-3 pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0"><ClipboardCheck size={15} /></div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{batchOf(l.batchId)?.name}</p>
                  <p className="text-xs text-slate-400">{l.conductedBy} · {l.date}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{l.P} P · {l.AB} AB · {l.L} L</p>
                </div>
              </div>
            ))}
            {!recentLogs.length && <p className="text-sm text-slate-400">No lectures logged yet.</p>}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>Your batches</p>
          <button onClick={() => setView("batches")} className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline">View all <ChevronRight size={13} /></button>
        </div>
        <div style={autoGrid}>
          {myBatches.map((b) => <BatchCard key={b.id} batch={b} students={students} onClick={() => setActiveBatch(b.id)} />)}
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ setView, setActiveBatch }) {
  const { students, batches, sessionLog } = useData();
  const totalStudents = students.length;
  const avgAttendance = Math.round(students.reduce((a, s) => a + computeAttendance(s.history), 0) / totalStudents);
  const atRisk = students.filter((s) => riskInfo(s).level !== "safe").length;
  const chartData = batches.map((b) => ({ name: b.name, attendance: avgAttendanceOfBatch(students, b.id) }));
  const recentLogs = sessionLog.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Institute Overview</h1>
          <p className="text-sm text-slate-500 mt-1.5">Live snapshot across all mentors and batches.</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Today</p>
          <p className="text-sm font-medium text-slate-700">Wed, 8 Jul 2026</p>
        </div>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-5 gap-5">
        <StatCard label="Students" value={totalStudents} icon={GraduationCap} tone="indigo" />
        <StatCard label="Mentors" value={MENTORS.length} icon={Users} tone="slate" />
        <StatCard label="Batches" value={batches.length} icon={BookOpen} tone="amber" />
        <StatCard label="Avg. Attendance" value={`${avgAttendance}%`} icon={TrendingUp} tone="emerald" />
        <StatCard label="At-Risk" value={atRisk} icon={AlertTriangle} tone="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Institute attendance trend — last 7 days</p>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={TREND}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[60, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="attendance" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 4, fill: "#4f46e5" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Attendance by batch</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={90} />
              <Tooltip cursor={{ fill: "#f8fafc" }} />
              <Bar dataKey="attendance" fill="#818cf8" radius={[0, 6, 6, 0]} barSize={9} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Recent attendance activity — all mentors</p>
        <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-3">
          {recentLogs.map((l) => (
            <div key={l.id} className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs font-medium text-indigo-600">{batchOf(l.batchId)?.name}</p>
              <p className="text-sm font-medium text-slate-800 mt-1 truncate">{l.topic}</p>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><UserCog size={11} />{l.conductedBy}</p>
              <p className="text-xs text-slate-400">{l.date} · {l.P} P · {l.AB} AB · {l.L} L</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-slate-700" style={{ fontFamily: "'Sora', sans-serif" }}>All batches</p>
          <button onClick={() => setView("batches")} className="text-xs font-medium text-indigo-600 flex items-center gap-1 hover:underline">View all <ChevronRight size={13} /></button>
        </div>
        <div style={autoGrid}>
          {batches.slice(0, 3).map((b) => <BatchCard key={b.id} batch={b} students={students} onClick={() => setActiveBatch(b.id)} />)}
        </div>
      </div>
    </div>
  );
}

function OperationsDashboard({ user, setView }) {
  const { scheduleEntries, students } = useData();
  const todays = scheduleEntries.filter((e) => e.date === TODAY_ISO);
  const uniqueMentorsToday = new Set(todays.map((e) => e.mentorId)).size;
  const totalStudents = students.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Good day, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-sm text-slate-500 mt-1.5">Build the class schedule and keep every mentor in sync.</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard label="Classes Today" value={todays.length} icon={CalendarClock} tone="indigo" />
        <StatCard label="Mentors Covered Today" value={uniqueMentorsToday} icon={Users} tone="emerald" sub={`of ${MENTORS.length} total`} />
        <StatCard label="Batches" value={BATCHES.length} icon={BookOpen} tone="amber" />
        <StatCard label="Students" value={totalStudents} icon={GraduationCap} tone="slate" />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <button onClick={() => setView("schedule-builder")} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3"><CalendarPlus size={20} /></div>
          <p className="font-semibold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Build the schedule</p>
          <p className="text-sm text-slate-500 mt-1">Assign a batch, date, time, and mentor — attendance unlocks for them automatically.</p>
        </button>
        <button onClick={() => setView("batches")} className="text-left bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-indigo-300 hover:shadow-md transition-all">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3"><BookOpen size={20} /></div>
          <p className="font-semibold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Browse all batches</p>
          <p className="text-sm text-slate-500 mt-1">Check roster sizes, attendance health, and mentors across the institute.</p>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>Today's schedule — {formatFullDate(TODAY_ISO)}</p>
        {!todays.length && <p className="text-sm text-slate-400">Nothing scheduled today yet.</p>}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {todays.map((e) => (
            <div key={e.id} className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs font-semibold text-indigo-600" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{to12Hour(e.time)}</p>
              <p className="text-sm font-medium text-slate-800 mt-1">{batchOf(e.batchId)?.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">{MENTORS.find((m) => m.id === e.mentorId)?.name || "Unassigned"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const REPORT_TYPES = [
  { key: "faculty", label: "Faculty wise", dim: "faculty" },
  { key: "mentor", label: "Mentor wise", dim: "mentor" },
  { key: "batch", label: "Batch wise", dim: "batch" },
  { key: "product", label: "Product wise", dim: "product" },
  { key: "subject", label: "Subject wise", dim: "subject" },
  { key: "period", label: "Month / Quarter / Year", dim: null },
];

function ReportsView() {
  const { students } = useData();
  const [active, setActive] = useState("faculty");
  const [date, setDate] = useState(TODAY_ISO);
  const [period, setPeriod] = useState("month");

  const activeType = REPORT_TYPES.find((r) => r.key === active);
  const dateLabel = formatDateLabel(date);
  const rows = activeType.dim ? computeReport(students, dateLabel, activeType.dim) : [];
  const totalMarked = rows.reduce((a, r) => a + r.total, 0);
  const overallPct = totalMarked ? Math.round(rows.reduce((a, r) => a + r.pct * r.total, 0) / totalMarked) : 0;
  const periodData = period === "month" ? MONTHLY_TREND : period === "quarter" ? QUARTERLY_TREND : YEARLY_TREND;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><BarChart3 size={26} className="text-indigo-600" /> Attendance Reports</h1>
        <p className="text-sm text-slate-500 mt-1.5">Daily attendance broken down by faculty, mentor, batch, product, and subject.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {REPORT_TYPES.map((r) => (
          <button key={r.key} onClick={() => setActive(r.key)} className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${active === r.key ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300"}`}>
            {r.label}
          </button>
        ))}
      </div>

      {active !== "period" ? (
        <>
          <div className="flex items-center justify-between flex-wrap gap-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1.5 block rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase tracking-wide" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Overall attendance — {formatFullDate(date)}</p>
                <p className="text-4xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>{totalMarked ? `${overallPct}%` : "—"}</p>
              </div>
              {!!rows.length && (
                <ExportButton label="Export PDF" onExport={() => printCanvasAsPDF(drawReportCanvas("IMS Gujarat", `${activeType.label} Attendance — ${formatFullDate(date)}`, activeType.label, rows), `${fileSafe(activeType.label)}_Attendance_${fileSafe(formatFullDate(date))}.pdf`)} />
              )}
            </div>
          </div>

          {!rows.length ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-slate-400">No attendance recorded for {formatFullDate(date)} yet.</div>
          ) : (
            <div id="report-export-area" className="space-y-6 bg-slate-50 p-1">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat — {activeType.label} Attendance — {formatFullDate(date)}</p>
                <ResponsiveContainer width="100%" height={Math.max(220, rows.length * 42)}>
                  <BarChart data={rows} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="key" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={150} />
                    <Tooltip cursor={{ fill: "#f8fafc" }} />
                    <Bar dataKey="pct" fill="#4f46e5" radius={[0, 6, 6, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white text-left">
                      <th className="px-5 py-3 text-xs font-semibold uppercase">{activeType.label}</th>
                      <th className="px-5 py-3 text-xs font-semibold uppercase">Present</th>
                      <th className="px-5 py-3 text-xs font-semibold uppercase">Absent</th>
                      <th className="px-5 py-3 text-xs font-semibold uppercase">Leave</th>
                      <th className="px-5 py-3 text-xs font-semibold uppercase">Total</th>
                      <th className="px-5 py-3 text-xs font-semibold uppercase">Attendance %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.key} className="border-b border-slate-100">
                        <td className="px-5 py-3 font-medium text-slate-800">{r.key}</td>
                        <td className="px-5 py-3 text-emerald-700">{r.P}</td>
                        <td className="px-5 py-3 text-rose-700">{r.AB}</td>
                        <td className="px-5 py-3 text-amber-700">{r.L}</td>
                        <td className="px-5 py-3 text-slate-500">{r.total}</td>
                        <td className="px-5 py-3 font-semibold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{r.pct}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              {["month", "quarter", "year"].map((p) => (
                <button key={p} onClick={() => setPeriod(p)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${period === p ? "bg-indigo-600 text-white" : "text-slate-500"}`}>{p[0].toUpperCase() + p.slice(1)}</button>
              ))}
            </div>
            <ExportButton label="Export PDF" onExport={() => printCanvasAsPDF(drawReportCanvas("IMS Gujarat", `Attendance Trend — ${period[0].toUpperCase() + period.slice(1)}ly`, "Period", periodData.map((p) => ({ key: p.label, P: "", AB: "", L: "", total: "", pct: p.pct }))), `Attendance_Trend_${fileSafe(period)}.pdf`)} />
          </div>
          <div id="report-export-period" className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <p className="text-sm font-semibold text-slate-700 mb-4" style={{ fontFamily: "'Sora', sans-serif" }}>IMS Gujarat — Attendance Trend — {period[0].toUpperCase() + period.slice(1)}ly</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={periodData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="pct" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={44} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-400 mt-4">Aggregated trend shown for demo purposes — the daily reports above are computed live from actual attendance records.</p>
          </div>
        </>
      )}
    </div>
  );
}

function MentorsView() {
  const { students } = useData();
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Sora', sans-serif" }}>Mentors</h1>
      <div style={autoGrid}>
        {MENTORS.map((m) => {
          const myBatches = BATCHES.filter((b) => b.mentorId === m.id);
          const list = students.filter((s) => myBatches.some((b) => b.id === s.batchId));
          const avg = Math.round(list.reduce((a, s) => a + computeAttendance(s.history), 0) / list.length);
          const risky = list.filter((s) => riskInfo(s).level !== "safe").length;
          return (
            <div key={m.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold shrink-0">{m.name.split(" ").map((n) => n[0]).join("")}</div>
                <div className="min-w-0"><p className="font-semibold text-slate-900 truncate text-lg" style={{ fontFamily: "'Sora', sans-serif" }}>{m.name}</p><p className="text-sm text-slate-400">{m.subject} Mentor</p></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-4">
                <div className="bg-slate-50 rounded-lg py-2.5"><p className="text-sm font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{myBatches.length}</p><p className="text-[10px] text-slate-400 uppercase">Batches</p></div>
                <div className="bg-slate-50 rounded-lg py-2.5"><p className="text-sm font-bold text-slate-800" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{avg}%</p><p className="text-[10px] text-slate-400 uppercase">Avg. Att.</p></div>
                <div className="bg-slate-50 rounded-lg py-2.5"><p className={`text-sm font-bold ${risky ? "text-rose-600" : "text-slate-800"}`} style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{risky}</p><p className="text-[10px] text-slate-400 uppercase">At-Risk</p></div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">{myBatches.map((b) => <span key={b.id} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg">{b.name}</span>)}</div>
              <div className="pt-3 border-t border-slate-50">
                <WhatsAppButton phone={m.phone} message={`Hi ${m.name}, this is a quick check-in from admin regarding your batches' progress. Please share an update when free. - IMS Gujarat Admin`} label="Message mentor" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BroadcastView({ onSend }) {
  const [selected, setSelected] = useState(MENTORS.map((m) => m.id));
  const [message, setMessage] = useState("");
  function toggle(id) { setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]); }
  function send() {
    if (!message.trim() || !selected.length) return;
    const first = MENTORS.find((m) => m.id === selected[0]);
    if (first) window.open(waLink(first.phone, message), "_blank");
    onSend(`Broadcast sent to ${selected.length} mentor${selected.length > 1 ? "s" : ""}.`);
    setMessage("");
  }
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2.5" style={{ fontFamily: "'Sora', sans-serif" }}><Megaphone size={24} className="text-indigo-600" /> Broadcast to Mentors</h1>
        <p className="text-sm text-slate-500 mt-1.5">Send a WhatsApp update to one or more mentors at once.</p>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Recipients</p>
          <div className="flex flex-wrap gap-2">
            {MENTORS.map((m) => (
              <button key={m.id} onClick={() => toggle(m.id)} className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${selected.includes(m.id) ? "bg-indigo-50 border-indigo-300 text-indigo-700" : "bg-white border-slate-200 text-slate-500"}`}>
                {selected.includes(m.id) ? <CheckCircle2 size={15} /> : <Circle size={15} />}{m.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2.5" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Message</p>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="e.g. Please submit this week's attendance sheets by Friday EOD." className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none" />
        </div>
        <button onClick={send} disabled={!message.trim() || !selected.length} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold rounded-xl py-3 text-sm transition-colors">
          <Send size={15} /> Send broadcast to {selected.length} mentor{selected.length !== 1 ? "s" : ""}
        </button>
      </div>
    </div>
  );
}

/* ============================= SHELL ============================= */

function Shell({ user, onLogout }) {
  const [view, setView] = useState("dashboard");
  const [prevView, setPrevView] = useState("dashboard");
  const [activeBatch, setActiveBatch] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [toast, setToast] = useState("");

  function navigate(v) { setPrevView(view); setView(v); }
  function openBatch(id) { setPrevView(view); setActiveBatch(id); setView("batch-detail"); }

  return (
    <div className="min-h-screen bg-slate-50 flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');`}</style>
      <Sidebar user={user} view={view} setView={navigate} onLogout={onLogout} />
      <main className="flex-1 p-6 lg:p-10">
        <div className="max-w-screen-2xl mx-auto w-full">
          {view === "dashboard" && user.role === "mentor" && <MentorDashboard user={user} setView={navigate} setActiveBatch={openBatch} />}
          {view === "dashboard" && user.role === "admin" && <AdminDashboard setView={navigate} setActiveBatch={openBatch} />}
          {view === "dashboard" && user.role === "operations" && <OperationsDashboard user={user} setView={navigate} />}
          {view === "batches" && <BatchesView user={user} setActiveBatch={openBatch} allBatches={user.role !== "mentor"} />}
          {view === "batch-detail" && <BatchDetailView batchId={activeBatch} setView={navigate} prevView={prevView} onSelectStudent={setSelectedStudent} />}
          {view === "take-attendance" && (user.role === "mentor" || user.role === "operations") && <TakeAttendanceView user={user} onSubmitted={setToast} />}
          {view === "schedule" && user.role === "mentor" && <ScheduleView user={user} />}
          {view === "schedule-builder" && user.role === "operations" && <ScheduleBuilderView user={user} onSubmitted={setToast} />}
          {view === "batch-transfer" && user.role === "operations" && <BatchTransferView user={user} onSubmitted={setToast} />}
          {view === "atrisk" && <AtRiskView user={user} onSelectStudent={setSelectedStudent} />}
          {view === "mentors" && (user.role === "admin" || user.role === "operations") && <MentorsView />}
          {view === "broadcast" && user.role === "admin" && <BroadcastView onSend={setToast} />}
          {view === "reports" && user.role === "admin" && <ReportsView />}
        </div>
      </main>
      <StudentDrawer student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  if (!user) return <LoginScreen onLogin={setUser} />;
  return (
    <DataProvider>
      <Shell user={user} onLogout={() => setUser(null)} />
    </DataProvider>
  );
}