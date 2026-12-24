import "@fontsource-variable/inter";

import "./style.css";
import {
  createIcons,
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Layers,
  PenLine,
  ClipboardList,
  FileText,
  CircleX,
  Zap,
  ChartNoAxesColumn,
  Settings,
  ArrowRight,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  Flame,
  Target,
  Clock3,
  Check,
  Bookmark,
  Flag,
  GraduationCap,
  Users,
  Scale,
  Landmark,
  HeartPulse,
  Globe,
  Shield,
  Brain,
  Library,
  Compass,
  Trophy,
  Timer,
  History,
  CalendarCheck,
  Play,
  ArrowLeft,
  ChartPie,
  BookMarked,
  Search,
  Printer,
  CheckCheck,
} from "lucide";
const icons = {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Layers,
  PenLine,
  ClipboardList,
  FileText,
  CircleX,
  Zap,
  ChartNoAxesColumn,
  Settings,
  ArrowRight,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  Flame,
  Target,
  Clock3,
  Check,
  Bookmark,
  Flag,
  GraduationCap,
  Users,
  Scale,
  Landmark,
  HeartPulse,
  Globe,
  Shield,
  Brain,
  Library,
  Compass,
  Trophy,
  Timer,
  History,
  CalendarCheck,
  Play,
  ArrowLeft,
  ChartPie,
  BookMarked,
  Search,
  Printer,
  CheckCheck,
};
const { L, C, Q, Z, S, subject, date, meta } = await fetch("/course.json").then(
  (r) => r.json(),
);
const ls = Object.keys(L),
  cs = Object.keys(C),
  bank = Object.keys(Q).filter((q) => !Z.includes(q) && !Q[q].photo),
  photoIds = Object.keys(Q).filter((q) => Q[q].photo),
  uniquePhotos = [
    ...new Map(
      [...photoIds].reverse().map((id) => {
        const m = Q[id];
        return [
          [m.s, ...m.o.map((o) => o[0])]
            .map((s) => s.toLowerCase().replace(/[^a-z0-9]/g, ""))
            .join("|"),
          id,
        ];
      }),
    ).values(),
  ].reverse(),
  wk = (l) => l.split(".")[0],
  weeks = [...new Set(ls.map(wk))];
const names = meta.weeks;
const wi = [
  "",
  "",
  "layers",
  "users",
  "landmark",
  "scale",
  "library",
  "",
  "heart-pulse",
  "shield",
  "brain",
  "book-open",
  "flag",
  "globe",
  "",
  "compass",
];
const plum =
  '<svg aria-hidden="true" viewBox="0 0 24 24" style="width:1.18em;height:1.18em;vertical-align:middle;display:inline-block;stroke:none"><path fill="#855434" d="M11 8Q10 4 14 1L15 2Q12 5 13 8Z"/><path fill="#86c957" d="M12 6Q12 1 21 2Q19 8 12 6"/><ellipse fill="#68349e" cx="12" cy="14" rx="9" ry="9.5"/><ellipse fill="#9852cc" cx="10" cy="13" rx="7.2" ry="8.4"/><path fill="#672e91" d="M12 5Q18 12 11 22Q20 13 12 5"/><ellipse fill="#dfaffb" cx="7.5" cy="10" rx="1.5" ry="2.7" transform="rotate(30 7.5 10)"/></svg>';
const plumTitle =
  'Сливы <span role="img" aria-label="три сливы" style="white-space:nowrap">' +
  plum.repeat(3) +
  "</span>";
const modeTitle = (mode) =>
  ["По фото", "Сливы"].includes(mode) ? plumTitle : esc(mode);
const nav = [
  "Dashboard",
  "Study Plan",
  "Lectures",
  "Flashcards",
  "Practice",
  "Mock Exam",
  "Zero Variant",
  "Mistakes",
  "Quick Review",
  "Statistics",
  "Settings",
  plumTitle,
];
const ni =
  "layout-dashboard calendar-days book-open layers pen-line clipboard-list file-text circle-x zap chart-no-axes-column settings file-text".split(
    " ",
  );
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  now = () => Date.now(),
  day = (n = 0) => {
    let d = new Date();
    d.setDate(d.getDate() + n);
    return d.toLocaleDateString("sv-SE");
  },
  days = () =>
    Math.max(0, Math.round((Date.parse(date) - Date.parse(day())) / 86400000));
const key = "sp3-" + subject,
  initial = {
    h: [],
    marks: [],
    read: [],
    due: {},
    grades: [],
    exams: [],
    todo: [],
    hours: 3,
    seconds: 0,
    theme: "dark",
    name: "Студент",
    rec: 0,
    flags: [],
  };
let p = { ...initial, ...JSON.parse(localStorage.getItem(key) || "{}") },
  lastStored = localStorage.getItem(key),
  save = () => {
    if (localStorage.getItem(key) !== lastStored) return;
    const data = JSON.stringify(p);
    if (data !== lastStored) {
      localStorage.setItem(key, data);
      lastStored = data;
    }
  };
window.addEventListener("storage", (event) => {
  if (event.key !== key || !event.newValue) return;
  const newer = localStorage.getItem(key);
  if (!newer || newer === lastStored) return;
  const updated = JSON.parse(newer);
  const timeOnly =
    JSON.stringify({ ...updated, seconds: p.seconds }) === JSON.stringify(p);
  lastStored = newer;
  p = { ...structuredClone(initial), ...updated };
  if (timeOnly) {
    if (view === "cards" && cardLesson && p.decks?.[cardLesson])
      cards = p.decks[cardLesson];
    return;
  }
  if ((view === "run" && !p.run) || (view === "cards" && cardLesson)) {
    view = "";
    page = 0;
  }
  render(false);
});
const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  I = (n) => '<i data-lucide="' + n + '"></i>',
  B = (s, a, cl = "", title = "") =>
    '<button class="' +
    cl +
    '" data-do="' +
    a +
    '" title="' +
    title +
    '">' +
    s +
    "</button>",
  go = (i, s) => B(s, "go " + i, "link"),
  join = (a, f) => a.map(f).join(""),
  pct = (a, b) => (b ? Math.round((a * 100) / b) : 0),
  rate = (a) =>
    a.length ? pct(a.filter((x) => x.ok).length, a.length) + "%" : "—",
  time = (t) =>
    Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0"),
  shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  bar = (v) => '<div class="bar"><div style="width:' + v + '%"></div></div>',
  box = (s) => "<section>" + s + "</section>",
  row = (a, b) =>
    '<div class="row">' + a + '<div class="right">' + b + "</div>" + "</div>",
  tag = (s) => '<span class="tag">' + s + "</span>",
  small = (s) => "<small>" + s + "</small>",
  opt = (v, t, b) =>
    '<option value="' +
    v +
    '" ' +
    (b ? "selected" : "") +
    ">" +
    t +
    "</option>",
  select = (id, a, v) =>
    '<select id="' +
    id +
    '">' +
    join(a, (x) => opt(x, x, x === v)) +
    "</select>",
  title = (t, s = "") => "<h1>" + t + "</h1>" + small(s),
  action = (s, a) => B(s + I("arrow-right"), a, "primary"),
  empty = (t) => box(t + " " + go(4, "Перейти в Practice →"));
let page = 0,
  lecture = "",
  level = "Standard",
  filter = "",
  search = "",
  week = "",
  view = "",
  cards = [],
  flip = false,
  reverse = false,
  report,
  match,
  reviewUntil,
  series = "Ответы",
  duration = 7;
let h, qh, ch, weak, due, mist, done, master, seen, acc, streak, exams;
function status(a = []) {
  if (!a.length) return "Unseen";
  let x = a.at(-1);
  if (!x.ok || x.g) return "Weak";
  let last = a.slice(-3);
  if (
    last.length === 3 &&
    last.every((y) => y.ok && !y.g && y.sec < 135) &&
    new Set(last.map((y) => y.id)).size > 1 &&
    new Set(last.map((y) => y.run)).size > 1
  )
    return "Mastered";
  return last.filter((y) => y.ok && !y.g).length >= 2 ? "Familiar" : "Learning";
}
function calc() {
  h = p.h;
  qh = Object.groupBy(h, (x) => x.id);
  ch = Object.groupBy(
    h.filter((x) => !Z.includes(x.id)),
    (x) => Q[x.id].c,
  );
  weak = cs.filter((c) => status(ch[c]) === "Weak");
  master = cs.filter((c) => status(ch[c]) === "Mastered");
  due = cs.filter((c) => p.due[c]?.at <= now());
  mist = Object.keys(qh).filter((q) => status(qh[q]) === "Weak");
  seen = cs.filter((c) => p.read.includes(c) || ch[c] || p.due[c]);
  done = ls.filter((l) => L[l].c.every((c) => seen.includes(c)));
  acc = rate(h);
  streak = 0;
  for (let x of h.slice().reverse()) {
    if (!x.ok || x.g) break;
    streak++;
  }
  exams = p.exams.filter((x) => x.exam && !x.zero && x.ids.length === 40);
}
const wc = (w) => cs.filter((c) => wk(C[c].l) === w),
  cov = (a) => pct(a.filter((c) => seen.includes(c)).length, a.length);
const priority = () =>
    ls
      .filter((l) => !meta.optional.includes(wk(l)))
      .sort((a, b) => weight(b) - weight(a)),
  weight = (l) =>
    L[l].c.reduce(
      (n, c) =>
        n +
        (weak.includes(c)
          ? 5
          : due.includes(c)
            ? 3
            : !seen.includes(c)
              ? 2
              : master.includes(c)
                ? 0
                : 1),
      0,
    );
function next() {
  return p.last && !done.includes(p.last) ? p.last : priority()[0];
}
const ring = (v) =>
  '<span class="ring" style="--v:' + v + '%"><b>' + v + "%</b></span>";
function chart() {
  let a = Array.from({ length: duration }, (_, i) => {
    let d = day(i - duration + 1),
      t = h.filter((x) => x.date === d);
    return [
      d,
      series === "Ответы"
        ? t.length
        : series === "Точность"
          ? pct(t.filter((x) => x.ok).length, t.length)
          : Object.values(
              Object.groupBy(
                h.filter((x) => x.date <= d && !Z.includes(x.id)),
                (x) => Q[x.id].c,
              ),
            ).filter((a) => status(a) === "Mastered").length,
    ];
  });
  let max = Math.max(4, ...a.map((x) => x[1]));
  return box(
    row("<h3>Активность</h3>", B(duration + " дней", "range", "mini")) +
      select("series", ["Ответы", "Точность", "Освоено"], series) +
      '<div class="chart">' +
      join(
        a,
        ([d, n], i) =>
          '<div title="' +
          d +
          " · " +
          n +
          '"><b>' +
          n +
          '</b><em style="height:' +
          Math.max(3, (n * 90) / max) +
          'px"></em>' +
          small(
            duration === 7
              ? new Date(d).toLocaleDateString("ru", { weekday: "short" })
              : i % 5
                ? ""
                : d.slice(-2),
          ) +
          "</div>",
      ) +
      "</div>",
  );
}
const tile = (ic, name, n, color = "purple") =>
  box(
    '<div class="flex"><span class="icon ' +
      color +
      '">' +
      I(ic) +
      "</span>" +
      name +
      "</div><strong>" +
      n +
      "</strong>",
  );
function weekrow(w) {
  let a = wc(w),
    v = cov(a);
  return B(
    '<span class="icon ' +
      ["purple", "blue", "pink", "green", "orange"][weeks.indexOf(w) % 5] +
      '">' +
      I(wi[w] || "book-open") +
      '</span><div class="grow">' +
      small("Неделя " + w) +
      "<b>" +
      names[w] +
      '</b></div><div class="wb">' +
      bar(v) +
      "</div>" +
      v +
      "% " +
      I("chevron-right"),
    "week " + w,
    "week",
  );
}
function home() {
  const v = cov(cs);
  return (
    row(
      "<div>" +
        title(
          "Привет, " + esc(p.name) + "!",
          "Твоя подготовка к финальному экзамену",
        ) +
        "</div>",
      '<div class="count">' +
        I("calendar-days") +
        (days()
          ? "До экзамена " + days() + " дн."
          : day() === date
            ? "Экзамен сегодня"
            : "Экзамен прошёл") +
        "</div>",
    ) +
    pathBanner() +
    (p.run && !p.run.lesson ? resumeBox() : "") +
    '<div class="grid four">' +
    tile(
      "book-open",
      "Изучено тем",
      done.length + " <sub>/ " + ls.length + "</sub>",
    ) +
    tile(
      "check-check",
      "Решено вопросов",
      Object.keys(qh).filter((q) => qh[q].some((x) => x.pick != null)).length,
      "blue",
    ) +
    tile("target", "Точность", acc, "green") +
    tile(
      "clock-3",
      "Время занятий",
      Math.floor(p.seconds / 3600) +
        " ч " +
        (Math.floor(p.seconds / 60) % 60) +
        " мин",
      "orange",
    ) +
    "</div>" +
    '<div class="grid split">' +
    box(
      row("<h3>Прогресс по неделям</h3>", go(2, "Все темы →")) +
        join(weeks, weekrow),
    ) +
    "<div>" +
    box(
      '<h3>Общий прогресс</h3><div class="flex progress">' +
        ring(v) +
        '<div class="grow">' +
        row("Coverage", v + "%") +
        row("Accuracy", acc) +
        row("Mastery", pct(master.length, cs.length) + "%") +
        "</div></div>",
    ) +
    chart() +
    '<div class="sideinfo">' +
    box(
      row(
        "Лучший Mock Exam",
        exams.length ? Math.max(...exams.map((x) => x.score)) + "/40" : "—",
      ) +
        row(
          "К повторению",
          go(
            7,
            new Set([...mist, ...p.flags]).size +
              " вопросов · " +
              due.length +
              " карточек",
          ),
        ) +
        row("Серия без подсказок", streak) +
        weakList(),
    ) +
    "</div></div></div>"
  );
}
function weakList() {
  return (
    "<h3>Слабые темы</h3>" +
    (weak.length
      ? join(
          weak
            .sort(
              (a, b) =>
                ch[b].filter((x) => !x.ok).length -
                ch[a].filter((x) => !x.ok).length,
            )
            .slice(0, 3),
          (c) => B(C[c].n, "focus " + c),
        )
      : small("Появятся после ошибок или ответов наугад."))
  );
}
const stages = ["Теория", "Карточки", "Практика", "Ошибки", "Контроль"];
let cardLesson = "";
function schedule(order = priority()) {
  const n = days() || 1,
    t = p.hours * 60;
  let spent = 0;
  const items = order.map((l) => {
    const size = S[L[l].k][1].join("").length;
    const mins = Math.ceil(9 + Math.min(24, size / 1800) + weight(l) / 2);
    let d = "Резерв · не помещается в бюджет";
    if (mins <= t) {
      if ((spent % t) + mins > t) spent = Math.ceil(spent / t) * t;
      if (spent + mins <= n * t) {
        d = day(Math.floor(spent / t));
        spent += mins;
      }
    }
    return { l, mins, d };
  });
  p.schedule = { items, days: n, hours: p.hours };
}
function mark(l, i) {
  if (!p.todo.includes(l + i)) p.todo.push(l + i);
}
function stage(l) {
  return stages.findIndex((_, i) => !p.todo.includes(l + i));
}
function planOrder() {
  return p.schedule.items.map((x) => x.l);
}
function isLesson(l) {
  return !!l && planOrder().includes(l);
}
function currentLesson() {
  const order = planOrder();
  return isLesson(p.activeLesson) && stage(p.activeLesson) >= 0
    ? p.activeLesson
    : order.find((l) => stage(l) >= 0);
}
function lessonOfRun(r) {
  if (!r || !["Тренировка", "Контроль"].includes(r.mode) || !r.ids.length)
    return "";
  const l = C[Q[r.ids[0]].c].l;
  return r.ids.every((q) => C[Q[q].c].l === l) ? l : "";
}
function initPath() {
  if (
    p.schedule?.items?.length &&
    p.schedule.items.every((x) => Object.hasOwn(L, x.l))
  )
    return;
  schedule();
  p.todo ??= [];
  const grades = new Map(p.grades.map((x) => [x.c, +x.b]));
  for (const l of planOrder()) {
    if (L[l].c.every((c) => p.read.includes(c))) mark(l, 0);
    const pending = L[l].c.filter((c) => !(grades.get(c) >= 2));
    if (!pending.length) mark(l, 1);
    else if (p.todo.includes(l + "0") && pending.length < L[l].c.length) {
      p.decks ??= {};
      p.decks[l] = pending;
    }
  }
  for (const r of p.exams) {
    const l = lessonOfRun(r);
    if (isLesson(l) && r.ids.length >= 6)
      updateLesson({ ...r, lesson: l, step: r.exam ? 4 : 2 }, false);
  }
  const l = lessonOfRun(p.run);
  if (isLesson(l)) {
    p.run.lesson = l;
    p.run.step = p.run.exam ? 4 : 2;
    p.run.required = p.run.ids.length;
  }
  p.activeLesson = l || p.last || p.todo.at(-1)?.slice(0, -1);
}
function updateLesson(r, activate = true) {
  const l = r.lesson;
  if (!isLesson(l)) return;
  if (activate) p.activeLesson = l;
  if (!r.ids.length || r.ids.length < r.required) return;
  const wrong = r.ids.filter((q) => r.ans[q] !== Q[q].x || r.g[q]);
  if (r.step === 4) {
    if (r.ids.every((q) => r.ans[q] != null)) mark(l, 4);
  } else {
    if (r.step === 2) mark(l, 2);
    p.corrections ??= {};
    p.corrections[l] = wrong;
    if (!wrong.length) mark(l, 3);
    else p.todo = p.todo.filter((x) => x !== l + "3");
  }
  if (stage(l) < 0 && activate) p.activeLesson = undefined;
}
function task(l = currentLesson()) {
  if (!l) return null;
  const r = p.run?.lesson === l ? p.run : null;
  const i = r
    ? r.step
    : p.decks?.[l]?.length && !p.todo.includes(l + "1")
      ? 1
      : stage(l);
  if (i < 0) return null;
  let label = stages[i],
    detail = "Шаг " + (i + 1) + " из 5";
  if (r) detail += " · Вопрос " + (r.i + 1) + " из " + r.ids.length;
  if (i === 1 && p.decks?.[l]?.length)
    detail += " · Осталось " + p.decks[l].length + " из " + L[l].c.length;
  if (i === 3 && p.corrections?.[l]?.length)
    detail += " · Осталось " + p.corrections[l].length;
  return { l, i, label, detail, cmd: r ? "resume" : "step " + l + " " + i };
}
function pathButton(previous) {
  const t = task(
    isLesson(previous) && stage(previous) >= 0 ? previous : currentLesson(),
  );
  if (!t) return action("План пройден · Mock Exam", "go 5");
  return action(
    (previous === t.l ? "Дальше · " : "Следующий урок " + t.l + " · ") +
      t.label,
    t.cmd,
  );
}
function pathBanner() {
  const t = task();
  if (!t) return box("<h3>Все уроки пройдены</h3>" + pathButton());
  const { l, i, label, detail, cmd } = t;
  const text =
    cmd === "resume" ||
    (i === 1 && p.decks?.[l]?.length) ||
    (i === 0 && p.activeLesson === l)
      ? "Продолжить"
      : i === 0
        ? "Приступить"
        : "Дальше";
  return (
    '<div class="hero"><div class="eyebrow">' +
    I("compass") +
    " STUDY PLAN · УРОК " +
    l +
    "</div><h2>" +
    L[l].t +
    "</h2><p>" +
    detail +
    "</p>" +
    action(text + " · " + label, cmd) +
    "</div>"
  );
}
function step(l, i) {
  if (p.run?.lesson === l && p.run.step === i) return act("resume");
  if (i === 0) {
    p.activeLesson = l;
    return learn(l);
  }
  if (i === 1) return deck(l);
  if (i === 2) return start("Тренировка", l);
  if (i === 3) {
    const a =
      p.corrections?.[l] ??
      mist.filter((q) => !Z.includes(q) && C[Q[q].c].l === l);
    if (a.length) return start("Разбор ошибок", l, a);
    p.activeLesson = l;
    mark(l, 3);
    return render();
  }
  return start("Контроль", l);
}
function plan() {
  const slots = Object.groupBy(p.schedule.items, (x) => x.d);
  const total = p.schedule.items.reduce((n, x) => n + x.mins, 0);
  const t = task();
  return (
    title(
      "Study Plan",
      "До " +
        date +
        " · Порядок и даты сохранены. Ответы не меняют расписание.",
    ) +
    box(
      (t
        ? row(
            "<div>" +
              small("Сейчас · " + t.detail) +
              "<h3>" +
              t.l +
              " · " +
              L[t.l].t +
              "</h3></div>",
            action("Продолжить · " + t.label, t.cmd),
          )
        : pathButton()) +
        row(
          "Часов в день",
          '<input id="hours" type="number" min=".5" max="16" step=".5" value="' +
            p.hours +
            '">',
        ) +
        small(
          "Нагрузка " +
            total +
            " мин · бюджет " +
            p.schedule.days * p.hours * 60 +
            " мин. Изменение часов обновит даты. Чтобы учесть новые ошибки, пересчитай порядок вручную.",
        ) +
        B("Пересчитать план", "replan") +
        B("Диагностика · 12 вопросов", "start Diagnostic"),
    ) +
    join(
      Object.entries(slots).sort(([a], [b]) => a.localeCompare(b, "en")),
      ([d, a]) =>
        box(
          row(
            "<h3>" + esc(d) + "</h3>",
            a.filter((x) => stage(x.l) < 0).length +
              " / " +
              a.length +
              " уроков · " +
              a.reduce((s, x) => s + x.mins, 0) +
              " мин",
          ) +
            join(
              a,
              ({ l, mins }) =>
                '<div class="planLesson ' +
                (t?.l === l ? "current" : "") +
                '"><h4>' +
                l +
                " · " +
                L[l].t +
                " · " +
                mins +
                " мин</h4>" +
                join(stages, (s, i) => {
                  const checked = p.todo.includes(l + i),
                    active = t?.l === l && t.i === i;
                  return (
                    '<div class="inline">' +
                    B(
                      checked ? I("check") : '<span class="tickspace"></span>',
                      "toggle todo " + l + i,
                      checked ? "ok" : "",
                      checked ? "Снять отметку" : "Отметить выполненным",
                    ) +
                    B(s, "step " + l + " " + i, active ? "active" : "link") +
                    "</div>"
                  );
                }) +
                "</div>",
            ),
        ),
    )
  );
}
function src(k, p) {
  return (
    "<details><summary>" +
    esc(S[k][0].split("\\").pop()) +
    " · " +
    (S[k][0].includes(".ppt") ? "слайд " : k === "2" ? "стр. " : "§ ") +
    p +
    "</summary><p>" +
    esc(S[k][1][p - 1]) +
    "</p></details>"
  );
}
function star(id) {
  return B(
    I("bookmark"),
    "toggle marks " + id,
    p.marks.includes(id) ? "active" : "",
    "Закладка",
  );
}
function compare(c) {
  return (
    "<table>" +
    join(
      C[c].g,
      (u) => "<tr><th>" + C[u].n + "</th><td>" + C[u].r + "</td></tr>",
    ) +
    "</table>"
  );
}
function concept(c, deep = false) {
  let m = C[c],
    s = S[m.k][1][m.p - 1];
  return (
    '<article id="c' +
    c +
    '">' +
    row(
      "<h3>" + m.n + "</h3>",
      "<div>" +
        star(c) +
        B(
          I("check"),
          "toggle read " + c,
          p.read.includes(c) ? "ok" : "",
          "Изучено",
        ) +
        "</div>",
    ) +
    tag(status(ch[c])) +
    "<p>" +
    m.r +
    "</p>" +
    (level === "Quick" && !deep
      ? ""
      : '<p lang="en">' +
        esc(s) +
        "</p>" +
        join(
          [
            ["Объясни проще", esc(m.simple)],
            ["Приведи пример", Q[c + "1"].ru + " → " + m.n],
            ["С чем можно перепутать?", compare(c)],
            ["Как запомнить?", esc(m.memory)],
            [
              "Покажи теорию",
              esc(
                S[m.k][1].find(
                  (t) =>
                    t.length > 180 &&
                    t.toLowerCase().includes(m.n.split(" (")[0].toLowerCase()),
                ) || s,
              ),
            ],
          ],
          ([x, y]) =>
            "<details><summary>" + x + "</summary>" + y + "</details>",
        )) +
    src(m.k, m.p) +
    "</article>"
  );
}
function source(k) {
  return (
    "<details><summary>" +
    esc(S[k][0]) +
    " · " +
    S[k][1].length +
    "</summary>" +
    join(
      S[k][1],
      (s, i) => "<p>" + small("§ " + (i + 1)) + " " + esc(s) + "</p>",
    ) +
    "</details>"
  );
}
const field = () =>
  '<input id="search" type="search" placeholder="Поиск по терминам и текстам…" value="' +
  esc(search) +
  '">';
function lorenz(v = 3) {
  let shares = [20 - 4 * v, 20 - 2 * v, 20, 20 + 2 * v, 20 + 4 * v],
    sum = 0,
    points = shares.map((n, i) => [50 + (i + 1) * 72, 220 - 2 * (sum += n)]);
  return (
    "<h3>Кривая Лоренца</h3>" +
    small(
      "Учебный пример · передвигай ползунок от равенства к концентрации дохода.",
    ) +
    '<svg class="lorenz" viewBox="0 0 440 260"><path d="M50 20V220H410" fill="none" stroke="currentColor"/><path d="M50 220L410 20" stroke="#999" stroke-dasharray="5 4"/><polyline fill="#8b5cf633" points="50,220 ' +
    points.join(" ") +
    '" stroke="#936afa" stroke-width="3"/>' +
    join(
      points,
      ([x, y], i) =>
        '<circle cx="' +
        x +
        '" cy="' +
        y +
        '" r="4" fill="#936afa"/><text x="' +
        (x - 15) +
        '" y="241">' +
        (i + 1) * 20 +
        '%</text><text x="8" y="' +
        (220 - (i + 1) * 40) +
        '">' +
        (i + 1) * 20 +
        "%</text>",
    ) +
    "</svg>" +
    small("X · население от бедных к богатым / Y · накопленный доход") +
    '<input type="range" min="0" max="4" value="' +
    v +
    '" id="lorenz">' +
    row("Доли пяти групп", shares.join(" · ") + " %") +
    row(
      "Джини ≈ " + (0.08 * v).toFixed(2),
      "Верх / низ ≈ " + (shares[4] / shares[0]).toFixed(2),
    ) +
    src("43", 36) +
    src("43", 37)
  );
}
function lectures() {
  if (!lecture)
    return (
      title("Lectures", ls.length + " раздела · " + meta.note) +
      field() +
      join(
        weeks,
        (w) =>
          '<div class="filter">' +
          box(
            weekrow(w) +
              (week === w || search
                ? join(
                    ls.filter((l) => wk(l) === w),
                    (l) =>
                      '<div class="filter">' +
                      row(goLecture(l), small(cov(L[l].c) + "%")) +
                      "<span hidden>" +
                      esc(L[l].c.map((c) => C[c].n + " " + C[c].r).join(" ")) +
                      "</span></div>",
                  )
                : ""),
          ) +
          "</div>",
      ) +
      box(
        "<h3>Библиотека источников</h3>" +
          join(
            Object.keys(S).filter((k) => S[k][1].length && k !== "2"),
            source,
          ),
      )
    );
  let v = L[lecture],
    a = v.c;
  return (
    B(I("arrow-left") + " Lectures", "go 2") +
    title(
      lecture + " · " + v.t,
      "Разбери два набора понятий и проверь себя на примерах.",
    ) +
    join(["Quick", "Standard", "Deep"], (s) =>
      B(s, "level " + s, s === level ? "active" : ""),
    ) +
    box(
      "<h3>Главная идея</h3><p>" +
        v.brief +
        "</p>" +
        (level === "Quick"
          ? ""
          : "<p>" +
            v.detail +
            "</p><details><summary>Источники конспекта</summary>" +
            join(v.refs, ([k, i]) => src(k, i)) +
            "</details>") +
        bar(cov(a)) +
        B("Flashcards", "deck " + lecture) +
        B("Practice", "drill " + lecture) +
        (isLesson(lecture) &&
        p.todo.includes(lecture + "0") &&
        stage(lecture) >= 0
          ? action(
              "Дальше · " + stages[stage(lecture)],
              "step " + lecture + " " + stage(lecture),
            )
          : ""),
    ) +
    (lecture === "2.3" && level !== "Quick"
      ? '<section id="lab">' + lorenz() + "</section>"
      : "") +
    join(a, (c) => concept(c)) +
    box(
      "<h3>Сравнение и ловушки</h3>" +
        compare(a[0]) +
        compare(a[3]) +
        small(
          "Проверь, какой признак в примере отличает правильный ответ от соседних понятий.",
        ) +
        (isLesson(lecture)
          ? p.todo.includes(lecture + "0")
            ? tag("Теория изучена") + " " + pathButton(lecture)
            : action(
                "Теория прочитана · Дальше к карточкам",
                "theory " + lecture,
              )
          : B("Отметить лекцию изученной", "read " + lecture)),
    ) +
    (level === "Deep"
      ? box(
          "<h3>Полный материал · English</h3>" +
            source(v.k) +
            (S[lecture] ? source(lecture) : ""),
        )
      : "")
  );
}
const goLecture = (l) => B(l + " · " + L[l].t, "learn " + l, "link");
const choose = (id = "lec") =>
  '<select id="' +
  id +
  '">' +
  opt("", "Все лекции", !filter) +
  join(ls, (l) => opt(l, l + " " + L[l].t, l === filter)) +
  "</select>";
const modes = [
  "Survival",
  "Blitz",
  "Matching",
  "Who Am I",
  "Battle of Terms",
  "Mastery",
  "Daily Challenge",
  "Confidence",
];
function practice() {
  return (
    title("Practice", "Выбери материал или начни адаптивную тренировку.") +
    resumeBox() +
    box(
      "<h3>Настройка тренировки</h3>" +
        join(
          weeks,
          (w) =>
            "<details><summary>Неделя " +
            w +
            " · " +
            names[w] +
            '</summary><label><input type="checkbox" data-week="' +
            w +
            '"> Вся неделя</label>' +
            join(
              ls.filter((l) => wk(l) === w),
              (l) =>
                '<label><input class="topic" type="checkbox" value="' +
                l +
                '" ' +
                (filter === l ? "checked" : "") +
                "> " +
                l +
                " " +
                L[l].t +
                "</label>",
            ) +
            "</details>",
        ) +
        '<div class="grid two"><label>Подбор' +
        select("pool", [
          "Adaptive",
          "Все",
          "Слабые",
          "Новые",
          "На повторение",
        ]) +
        "</label><label>Сложность" +
        select("diff", ["Любая", "Easy", "Medium", "Hard", "Exam"]) +
        '</label><label>Вопросов<input id="qty" type="number" min="1" max="' +
        bank.length +
        '" value="10"></label><label>Минуты · 0 без лимита<input type="number" id="limit" min="0" max="180" value="0"></label></div><label><input type="checkbox" id="mix" checked> Случайный порядок</label>' +
        action("Начать", "start Practice"),
    ) +
    box(
      "<h3>Дополнительные режимы</h3>" +
        join(modes, (s) => B(s, "start " + s.replaceAll(" ", "_"))) +
        small(
          "Используют выбранные темы. Survival до ошибки · рекорд " +
            p.rec +
            " · Blitz 60 секунд · Mastery по раундам до устойчивых ответов.",
        ),
    )
  );
}
function adaptive(a, n) {
  let b = shuffle(a),
    r = [],
    take = (f, k) => {
      for (let q of b.filter((q) => !r.includes(q) && f(Q[q].c, q)).slice(0, k))
        r.push(q);
    };
  take((c) => weak.includes(c), Math.round(0.4 * n));
  take((c) => !ch[c], Math.round(0.3 * n));
  take((c) => due.includes(c), Math.round(0.2 * n));
  take((c) => master.includes(c), Math.round(0.1 * n));
  take(() => true, n - r.length);
  return shuffle(r.slice(0, n));
}
function evidence(m) {
  return join(
    m.refs,
    ([k, i]) =>
      "<details><summary>" +
      esc(S[k][0].split(/[\\/]/).pop()) +
      " · § " +
      i +
      "</summary><p>" +
      esc(S[k][1][i - 1]) +
      "</p></details>",
  );
}
function answerText(m) {
  return m.noKey
    ? "Нет надёжного ответа"
    : "ABCD"[m.x] + ". " + esc(m.o[m.x][0]);
}
function answerList(qs) {
  return (
    '<details class="answer-list"><summary>Учить чисто ответы</summary>' +
    join(
      qs,
      (m) =>
        "<article><b>" +
        m.number +
        ". " +
        esc(m.s) +
        '</b><p class="' +
        (m.uncertain ? "" : "greenText") +
        '">' +
        (m.uncertain
          ? tag(m.noKey ? "Искажённый текст" : "Вероятно · вне зачёта") + " "
          : "") +
        answerText(m) +
        "</p><details><summary>Почему?</summary><p>" +
        esc(m.reason) +
        "</p>" +
        evidence(m) +
        "</details></article>",
    ) +
    "</details>"
  );
}
function photoPage() {
  return (
    title(
      plumTitle,
      "Ключ неофициальный. Местами текст восстановлен по смыслу. Спорные ответы не влияют на балл.",
    ) +
    resumeBox() +
    box(
      row(
        "<div><h2>Все варианты</h2>" +
          small(uniquePhotos.length + " вопросов без точных повторов") +
          "</div>",
        action("Вперемешку", "photos all mix"),
      ),
    ) +
    join([1, 2, 4, 12, 11], (v) => {
      const qs = photoIds.map((id) => Q[id]).filter((m) => m.variant === v);
      return box(
        tag(
          v >= 11
            ? "PDF · " +
                (v === 11 ? "отличия от фото, текст искажён" : "полный вариант")
            : v === 4
              ? "Май 2026"
              : "Декабрь 2024",
        ) +
          "<h2>Вариант " +
          (v % 10) +
          "</h2>" +
          small(
            "№ " +
              qs[0].number +
              "–" +
              qs.at(-1).number +
              " · вне зачёта " +
              qs.filter((m) => m.uncertain).length,
          ) +
          row(
            action("По порядку", "photos " + v),
            B("Вперемешку", "photos " + v + " mix"),
          ) +
          answerList(qs),
      );
    })
  );
}
function resumeBox() {
  return p.run
    ? box(
        row(
          modeTitle(p.run.mode) +
            " · " +
            (p.run.i + 1) +
            " / " +
            p.run.ids.length,
          action("Продолжить", "resume"),
        ),
      )
    : "";
}
function start(mode, l, custom) {
  mode = mode.replaceAll("_", " ");
  let exam = [
      "Official Simulation",
      "Random Exam",
      "Hard Exam",
      "Weakness Exam",
      "Original Exam",
      "Контроль",
    ].includes(mode),
    zero =
      ["Original Exam", "Zero Practice"].includes(mode) ||
      !!custom?.every((q) => Z.includes(q)),
    a = bank.filter((q) => !meta.optional.includes(wk(C[Q[q].c].l))),
    n = exam ? 40 : 12,
    sec = exam ? 5400 : 0;
  let topics = all(".topic:checked").map((x) => x.value);
  if (l) topics = [l];
  if (mode === "Mastery" && !topics.length) topics = [next()];
  if ((topics.length && !exam) || l)
    a = bank.filter((q) => topics.includes(C[Q[q].c].l));
  if (custom) {
    a = custom;
    n = a.length;
  } else if (zero) a = Z;
  else if (l) {
    n = 6;
    sec = exam ? 810 : 0;
    a = shuffle(a);
  } else if (exam) {
    let used = exams.flatMap((x) => x.ids),
      cnt = (q) => used.filter((u) => u === q).length;
    if (mode === "Hard Exam") a = a.filter((q) => Q[q].d === "Hard");
    a = shuffle(a).sort((u, v) => cnt(u) - cnt(v));
    if (mode === "Weakness Exam")
      a.sort((u, v) => +weak.includes(Q[v].c) - +weak.includes(Q[u].c));
    if (mode === "Official Simulation") {
      let pools = Object.values(Object.groupBy(a, (q) => wk(C[Q[q].c].l)));
      a = [];
      let concepts = new Set();
      for (let i = 0; i < 4; i++)
        for (let g of shuffle(pools)) {
          let u = g
            .filter((q) => !concepts.has(Q[q].c))
            .sort(
              (x, y) =>
                cnt(x) - cnt(y) ||
                Number(Q[y].d === "Exam") - Number(Q[x].d === "Exam"),
            )[0];
          if (u) {
            a.push(u);
            concepts.add(Q[u].c);
          }
        }
      a = shuffle(a.slice(0, 40));
    }
  } else if (mode === "Practice") {
    let d = $("#diff").value,
      f = $("#pool").value;
    n = Math.max(1, Math.min(bank.length, +$("#qty").value || 10));
    sec = Math.min(180, Math.max(0, +$("#limit").value)) * 60;
    a = a.filter(
      (q) =>
        (d === "Любая" || Q[q].d === d) &&
        (f === "Слабые"
          ? weak.includes(Q[q].c)
          : f === "Новые"
            ? !qh[q]
            : f === "На повторение"
              ? p.flags.includes(q) || due.includes(Q[q].c)
              : true),
    );
    if (f === "Adaptive") {
      a = adaptive(a, n);
      if (!$("#mix").checked)
        a.sort((x, y) => bank.indexOf(x) - bank.indexOf(y));
    } else if ($("#mix").checked) a = shuffle(a);
  } else if (mode === "Matching") {
    return matching(a);
  } else if (mode === "Daily Challenge") {
    if (p.daily?.date !== day()) p.daily = { date: day(), a: adaptive(a, 10) };
    a = p.daily.a;
  } else if (mode === "Mastery") {
    a = shuffle(a.filter((q) => !master.includes(Q[q].c)));
    n = 12;
  } else if (mode === "Who Am I") {
    let authors = a.filter((q) =>
      /^(Who |Which (author|thinker|scholar))/.test(Q[q].s),
    );
    a = authors.length
      ? shuffle(authors)
      : shuffle(a.filter((q) => q.endsWith("0") && !q.startsWith("e")));
  } else if (mode === "Battle of Terms")
    a = shuffle(a.filter((q) => ["Hard", "Medium"].includes(Q[q].d)));
  else {
    a = shuffle(a);
    if (["Blitz", "Survival"].includes(mode)) n = a.length;
    if (mode === "Blitz") sec = 60;
  }
  if (!a.length) return alert("Нет подходящих вопросов. Измени фильтры.");
  if (p.run && !confirm("Заменить незавершённую сессию?")) return;
  let ids = a.slice(0, n);
  const lesson = isLesson(l) ? l : "";
  if (lesson) p.activeLesson = l;
  p.run = {
    lesson,
    step: mode === "Контроль" ? 4 : mode === "Разбор ошибок" ? 3 : 2,
    required: ids.length,
    mode,
    exam,
    zero,
    ids,
    difficulty: $("#diff")?.value,
    orders: Object.fromEntries(
      ids.map((q) => {
        let z = Q[q].o.map((_, i) => i);
        return [q, Z.includes(q) || Q[q].photo ? z : shuffle(z)];
      }),
    ),
    i: 0,
    ans: {},
    checked: {},
    g: {},
    flags: [],
    conf: {},
    start: now(),
    stamp: now(),
    spent: {},
    end: sec ? now() + sec * 1000 : 0,
  };
  view = "run";
  render();
}
function examPage(z) {
  return (
    title(
      z ? "Zero Variant" : "Mock Exam",
      "40 вопросов · 90 минут · один ответ",
    ) +
    resumeBox() +
    (z
      ? box(
          "<p>Оригинал Final exam_v0.pdf. Сохранены порядок, повтор 29/39 и буквы E–H. Официального ключа нет. Семь спорных ответов отмечены в разборе.</p>" +
            action("Original Exam", "start Original_Exam") +
            B("Practice with explanations", "start Zero_Practice"),
        )
      : '<div class="grid two">' +
        join(
          ["Official Simulation", "Random Exam", "Hard Exam", "Weakness Exam"],
          (s, i) =>
            box(
              "<h3>" +
                s +
                "</h3><p>" +
                [
                  "Все основные недели, формат по инструкции преподавателя.",
                  "Случайная подборка с приоритетом новых вопросов.",
                  "Ситуации и близкие понятия.",
                  "В первую очередь темы, где были ошибки.",
                ][i] +
                "</p>" +
                action("Начать", "start " + s.replaceAll(" ", "_")),
            ),
        ) +
        "</div>") +
    history(z)
  );
}
function record(r, q) {
  if (r.checked[q]) return;
  let m = Q[q],
    x = {
      id: q,
      ok: r.ans[q] === m.x,
      g: !!r.g[q],
      sec: Math.round((r.spent[q] || 0) / 1000),
      date: day(),
      at: now(),
      run: r.start,
      conf: r.conf[q],
      pick: r.ans[q],
    };
  r.checked[q] = true;
  if (!m.uncertain) {
    if (x.pick != null) {
      if (!m.labels) {
        let delay =
          x.ok && !x.g
            ? Math.min(Math.max(60, days() * 360), x.sec > 90 ? 90 : 720)
            : 5;
        let at = now() + delay * 60000;
        if (!p.due[m.c] || !x.ok || x.g || p.due[m.c].at <= now())
          p.due[m.c] = { at, level: p.due[m.c]?.level || 0 };
      }
      p.h.push(x);
      calc();
      x.master = master.includes(m.c);
    } else if (!p.flags.includes(q)) p.flags.push(q);
    if (!r.exam && x.ok && !x.g && p.flags.includes(q)) toggle(p.flags, q);
  }
  if (
    !r.exam &&
    !r.zero &&
    !x.ok &&
    ["Practice", "Тренировка", "Mastery"].includes(r.mode)
  ) {
    let other =
      bank.find((u) => Q[u].c === m.c && !r.ids.includes(u) && !qh[u]) ||
      bank.find((u) => Q[u].c === m.c && !r.ids.includes(u));
    if (other) {
      let pos = r.i + 4;
      if (pos >= r.ids.length) {
        if (!p.due[m.c]) p.due[m.c] = { level: 0, at: now() };
      } else if (
        !r.difficulty ||
        r.difficulty === "Любая" ||
        Q[other].d === r.difficulty
      ) {
        r.ids[pos] = other;
        r.orders[other] = shuffle(Q[other].o.map((_, i) => i));
      }
    }
  }
}
function spend(r) {
  let q = r.ids[r.i];
  r.spent[q] =
    (r.spent[q] || 0) + Math.max(0, Math.min(r.end || now(), now()) - r.stamp);
  r.stamp = now();
}
function finish(auto = false) {
  let r = p.run;
  if (
    !auto &&
    r.exam &&
    !confirm(
      "Завершить попытку? Без ответа " +
        r.ids.filter((q) => r.ans[q] == null).length,
    )
  )
    return;
  spend(r);
  if (r.exam) {
    r.ids.forEach((q) => record(r, q));
    p.flags = [...new Set([...p.flags, ...r.flags])];
  } else r.ids = r.ids.filter((q) => r.checked[q]);
  r.score = r.ids.filter((q) => !Q[q].uncertain && r.ans[q] === Q[q].x).length;
  r.sec = Math.round(
    ((r.end ? Math.min(r.end, now()) : now()) - r.start) / 1000,
  );
  if (r.mode === "Survival") p.rec = Math.max(p.rec, r.score);
  if (r.ids.length) p.exams.push(r);
  updateLesson(r);
  report = r;
  p.run = null;
  view = "result";
  render();
}
function explain(q, r) {
  let m = Q[q],
    c = m.c,
    v = C[c],
    x = r.ans[q];
  if (m.photo)
    return (
      '<div class="explain">' +
      tag(
        m.noKey
          ? "Искажённый текст · вне зачёта"
          : m.uncertain
            ? "Гипотеза · вне зачёта"
            : x === m.x
              ? "Верно"
              : "Ошибка",
      ) +
      "<h3>" +
      answerText(m) +
      "</h3><p>" +
      esc(m.reason) +
      "</p>" +
      small(m.d) +
      evidence(m) +
      B("Открыть теорию", "focus " + c) +
      "</div>"
    );
  return (
    '<div class="explain">' +
    (m.uncertain
      ? tag("Гипотеза · вне зачёта")
      : tag(x === m.x ? "Верно" : "Ошибка")) +
    "<h3>" +
    esc(m.o[m.x][0]) +
    "</h3>" +
    (join(
      r.orders[q],
      (j) =>
        '<p class="' +
        (m.uncertain
          ? ""
          : j === m.x
            ? "greenText"
            : x === j
              ? "redText"
              : "") +
        '"><b>' +
        esc(m.o[j][0]) +
        "</b> · " +
        m.o[j][1] +
        "</p>",
    ) +
      (m.labels ? "" : small("Запомни · " + v.n + " — " + v.r))) +
    src(m.k, m.p) +
    B("Открыть теорию", "focus " + c) +
    "</div>"
  );
}
function run() {
  let r = p.run,
    q = r.ids[r.i],
    m = Q[q],
    checked = r.checked[q],
    x = r.ans[q],
    f = r.exam ? r.flags : p.flags;
  return (
    '<div class="narrow">' +
    row(
      "<h3>" +
        modeTitle(r.mode) +
        " · " +
        (r.i + 1) +
        " / " +
        r.ids.length +
        "</h3>",
      '<b id="timer"></b>',
    ) +
    bar((r.i + 1) / r.ids.length) +
    box(
      row(
        r.exam ? small("Select one answer") : tag(m.d),
        "<div>" +
          (r.exam ? "" : star(q)) +
          B(
            I("flag"),
            "flag",
            f.includes(q) ? "active" : "",
            "Для повторения",
          ) +
          "</div>",
      ) +
        "<h2>" +
        esc(m.s) +
        "</h2>" +
        (!r.exam && m.ru
          ? "<details " +
            (checked || p.translate ? "open" : "") +
            "><summary>Перевод вопроса</summary>" +
            esc(m.ru) +
            "</details>"
          : "") +
        join(r.orders[q], (j, i) =>
          B(
            "<b>" + (m.labels?.[i] || "ABCD"[i]) + "</b>" + esc(m.o[j][0]),
            "pick " + i,
            "option " +
              (checked && !m.uncertain && j === m.x
                ? "ok"
                : x === j
                  ? checked && !m.uncertain
                    ? "bad"
                    : "active"
                  : ""),
          ),
        ) +
        (r.exam
          ? row(
              B("Назад", "jump " + Math.max(0, r.i - 1)) +
                B("Снять ответ", "clear"),
              r.i < r.ids.length - 1
                ? action(
                    x == null ? "Пропустить" : "Далее",
                    "jump " + (r.i + 1),
                  )
                : action("Завершить", "finish"),
            )
          : checked
            ? explain(q, r) +
              action(r.i + 1 === r.ids.length ? "Результат" : "Дальше", "next")
            : (r.mode === "Confidence"
                ? "<p>Уверенность</p>" +
                  join(["Низкая", "Средняя", "Высокая"], (s) =>
                    B(s, "conf " + s, r.conf[q] === s ? "active" : ""),
                  )
                : "") +
              '<div class="tools">' +
              action("Проверить", "check") +
              B("Не знаю", "unknown") +
              B("Угадал", "guess", r.g[q] ? "active" : "") +
              "</div>"),
    ) +
    (r.exam
      ? box(
          row("<h3>Answer Sheet</h3>", B("Завершить", "finish")) +
            '<div class="sheet">' +
            join(r.ids, (u, i) =>
              B(
                i +
                  1 +
                  " " +
                  (r.ans[u] != null
                    ? (Q[u].labels || "ABCD")[r.orders[u].indexOf(r.ans[u])]
                    : "–") +
                  (r.flags.includes(u) ? " ⚑" : ""),
                "jump " + i,
                r.i === i ? "active" : r.ans[u] != null ? "filled" : "",
              ),
            ) +
            "</div>",
        )
      : small(
          "1–4 / A–D выбор · Enter проверка · Space разбор · G угадал · Shift+B закладка",
        ) + B("Завершить", "finish")) +
    "</div>"
  );
}
function history(z) {
  return box(
    "<h3>История</h3>" +
      (join(
        p.exams
          .map((r, i) =>
            r.exam && (z == null || z === r.zero)
              ? B(
                  new Date(r.start).toLocaleString("ru") +
                    " · " +
                    modeTitle(r.mode) +
                    " · " +
                    r.score +
                    "/" +
                    r.ids.filter((q) => !Q[q].uncertain).length,
                  "report " + i,
                )
              : "",
          )
          .reverse(),
        (s) => s,
      ) || small("Завершённых экзаменов пока нет.")),
  );
}
function result() {
  let r = report,
    a = r.ids.filter((q) => !Q[q].uncertain),
    wrong = a.filter((q) => r.ans[q] !== Q[q].x || r.g[q]),
    prev = p.exams
      .filter(
        (x) =>
          x.start < r.start &&
          x.exam === r.exam &&
          r.zero === x.zero &&
          x.ids.length === r.ids.length,
      )
      .at(-1);
  return (
    title("Результат", modeTitle(r.mode)) +
    (r.lesson
      ? box(
          row(
            "<div>" +
              small("Study Plan · Урок " + r.lesson) +
              "<h3>" +
              (r.ids.length < r.required ||
              (r.step === 4 && r.ids.some((q) => r.ans[q] == null))
                ? "Этап не завершён"
                : r.step === 4
                  ? "Контроль завершён"
                  : wrong.length
                    ? "К повторению · " + wrong.length
                    : "Все ответы верны") +
              "</h3></div>",
            pathButton(r.lesson),
          ),
        )
      : "") +
    box(
      "<strong>" +
        r.score +
        " / " +
        a.length +
        " · " +
        pct(r.score, a.length) +
        "%</strong><p>" +
        time(r.sec) +
        " · " +
        Math.round(r.sec / (r.ids.length || 1)) +
        " сек на вопрос</p>" +
        (prev ? "Предыдущая попытка · " + prev.score + "/" + a.length : "") +
        (r.zero
          ? "<p>Ключ по материалам курса. Спорные вопросы исключены из знаменателя.</p>"
          : "") +
        join(Object.entries(Object.groupBy(a, (q) => C[Q[q].c].l)), ([l, b]) =>
          row(
            goLecture(l),
            b.filter((q) => r.ans[q] === Q[q].x).length + " / " + b.length,
          ),
        ) +
        (r.lesson && r.step !== 4
          ? ""
          : wrong.length
            ? "<p>Начни повторение с " +
              C[Q[wrong[0]].c].n +
              "</p>" +
              action("Повторить ошибки", "retry")
            : go(4, "К тренировкам")) +
        (r.mode === "Mastery" && r.ids.some((u) => !master.includes(Q[u].c))
          ? B("Следующий раунд", "masterMore")
          : "") +
        B("Dashboard", "go 0"),
    ) +
    join(r.ids, (q, i) =>
      box(
        "<h3>" +
          (i + 1) +
          ". " +
          esc(Q[q].s) +
          "</h3>" +
          small(
            "Ответ · " +
              esc(Q[q].o[r.ans[q]]?.[0] || "Пропущено") +
              (r.g[q] ? " · угадал" : ""),
          ) +
          explain(q, r),
      ),
    )
  );
}
function deck(l = "", only = false, minutes = 0) {
  cards = shuffle(
    cs.filter((c) => (!l || C[c].l === l) && (!only || due.includes(c))),
  ).sort(
    (a, b) =>
      +due.includes(b) - +due.includes(a) ||
      +weak.includes(b) - +weak.includes(a),
  );
  if (!cards.length) return alert("Нет карточек к повторению для этой темы.");
  cardLesson = isLesson(l) && !minutes && !only ? l : "";
  if (cardLesson) {
    p.activeLesson = l;
    p.decks ??= {};
    if (p.decks[l]?.length) cards = p.decks[l];
    else p.decks[l] = cards;
  }
  reviewUntil = minutes ? now() + minutes * 60000 : 0;
  flip = false;
  view = "cards";
  render();
}
function flash() {
  return (
    title(
      "Flashcards",
      "Интервальное повторение · " + cs.length + " карточек",
    ) +
    box(
      "<h3>" +
        due.length +
        " к повторению</h3>" +
        choose() +
        '<label><input type="checkbox" id="reverse" ' +
        (reverse ? "checked" : "") +
        "> Определение → термин</label>" +
        action("Начать", "allcards") +
        B("Только назначенные", "duecards"),
    )
  );
}
function card() {
  if (!cards.length && cardLesson)
    return box(
      "<h3>Карточки пройдены · " +
        L[cardLesson].c.length +
        " из " +
        L[cardLesson].c.length +
        "</h3>" +
        pathButton(cardLesson) +
        B("К плану", "go 1"),
    );
  if (!cards.length) return box("Раунд пройден. " + go(3, "Новая колода"));
  let c = cards[0],
    m = C[c],
    s = S[m.k][1][m.p - 1],
    def = esc(s.includes(":") ? s.slice(s.indexOf(":") + 1) : s);
  if (reverse && !flip) def = esc(m.a);
  return (
    '<div class="narrow">' +
    row(
      title("Flashcards", cards.length + " осталось · " + m.l),
      '<b id="timer"></b>',
    ) +
    box(
      row(star(c), B("Закрыть", cardLesson ? "go 0" : "go 3")) +
        (cardLesson
          ? small(
              "Study Plan · Оцени каждую карточку на Good или Easy. Again и Hard вернут её в очередь.",
            ) +
            bar(
              pct(
                L[cardLesson].c.length - cards.length,
                L[cardLesson].c.length,
              ),
            )
          : "") +
        '<div class="face">' +
        (flip
          ? "<h2>" +
            m.n +
            "</h2><p>" +
            def +
            "</p>" +
            m.r +
            "<p>" +
            m.b +
            "</p>" +
            small(Q[c + "1"].ru) +
            compare(c) +
            src(m.k, m.p)
          : "<h2>" + (reverse ? def : m.n) + "</h2>") +
        "</div>" +
        (flip
          ? join(["Again", "Hard", "Good", "Easy"], (s, i) =>
              B(s, "grade " + i, i === 2 ? "primary" : ""),
            )
          : action("Показать ответ", "flip")),
    ) +
    "</div>"
  );
}
function matching(a) {
  let left = shuffle([...new Set(a.map((q) => Q[q].c))])
    .filter((c, i, arr) => arr.findIndex((u) => C[u].n === C[c].n) === i)
    .slice(0, 5);
  match = { left, right: shuffle(left), solved: [] };
  view = "match";
  render();
}
function matchingUI() {
  let m = match;
  return (
    title("Matching", "Выбери термин и соответствующее описание.") +
    box(
      m.solved.length === m.left.length
        ? "Готово! " + go(4, "Ещё игра")
        : '<div class="grid two">' +
            ["left", "right"]
              .map(
                (k) =>
                  "<div>" +
                  join(
                    m[k].filter((c) => !m.solved.includes(c)),
                    (c) =>
                      B(
                        k === "left" ? C[c].n : C[c].a,
                        k + " " + c,
                        "option " +
                          (m.sel === c && k === "left" ? "active" : ""),
                      ),
                  ) +
                  "</div>",
              )
              .join("") +
            "</div>" +
            small(m.msg || ""),
    )
  );
}
function errors() {
  let a = [...new Set([...mist, ...p.flags])].filter(
    (q) =>
      (!filter || C[Q[q].c].l === filter) &&
      (!difficulty || difficulty === "Все" || Q[q].d === difficulty),
  );
  return (
    title("Mistakes", "Ошибки, догадки и отмеченные вопросы") +
    choose() +
    select(
      "difficulty",
      ["Все", "Easy", "Medium", "Hard", "Exam", "Original"],
      difficulty,
    ) +
    (a.length
      ? action("Повторить", "redo") +
        join(
          a,
          (q) =>
            '<div class="mist" data-id="' +
            q +
            '">' +
            box(
              (qh[q]?.at(-1)?.conf === "Высокая"
                ? tag("Ошибка при высокой уверенности")
                : "") +
                esc(Q[q].s) +
                row(
                  B("Ответить", "single " + q),
                  B(
                    I("flag"),
                    "toggle flags " + q,
                    p.flags.includes(q) ? "active" : "",
                  ),
                ),
            ) +
            "</div>",
        )
      : empty("Нет вопросов по этому фильтру.")) +
    go(3, "Карточки к повторению · " + due.length)
  );
}
let difficulty = "",
  kind = "Все";
function quick() {
  let a = cs
    .filter((c) => !filter || C[c].l === filter)
    .filter((c) =>
      kind === "Закладки"
        ? p.marks.includes(c)
        : kind === "Ошибки"
          ? weak.includes(c)
          : kind === "Учёные"
            ? /\([A-Z][a-z]|^[A-Z][a-z]+ [A-Z][a-z]+/.test(
                S[C[c].k][1][C[c].p - 1].split(":")[0],
              ) || /^Who /.test(C[c].a)
            : kind === "Теории"
              ? /theory|theor|model|ism|perspective|approach|thesis/i.test(
                  C[c].n + " " + C[c].a,
                )
              : true,
    );
  return (
    title(
      "Quick Review",
      "Повтори ключевые различия или запусти раунд на время.",
    ) +
    field() +
    choose() +
    select(
      "kind",
      [
        "Все",
        "Учёные",
        "Теории",
        "Сравнения",
        "Ошибки",
        "Закладки",
        "Глоссарий",
      ],
      kind,
    ) +
    join([15, 30, 60], (n) => B(n + " мин", "minutes " + n)) +
    B(I("printer") + " Печать / PDF", "print") +
    (kind === "Закладки"
      ? join(
          p.marks.filter((q) => Q[q]),
          (q) => box(B(esc(Q[q].s), "single " + q) + star(q)),
        )
      : "") +
    (kind === "Глоссарий"
      ? join(
          ls.filter((l) => !filter || l === filter),
          (l) =>
            box(
              "<h3>" +
                L[l].t +
                "</h3>" +
                join(S[L[l].k][1], (s, i) =>
                  /^[^:]{2,60}: /.test(s)
                    ? '<p class="filter">' +
                      small(l + " § " + (i + 1)) +
                      esc(s) +
                      "</p>"
                    : "",
                ),
            ),
        )
      : join(
          a,
          (c) =>
            '<div class="filter">' +
            (kind === "Сравнения"
              ? C[c].g[0] === c
                ? box(compare(c))
                : ""
              : concept(c, true)) +
            "</div>",
        )) +
    (!a.length ? small("Нет подходящих карточек.") : "")
  );
}
function stats() {
  let first = Object.values(qh).map((a) => a[0]),
    rep = h.filter((x) => !first.includes(x));
  return (
    title(
      "Statistics",
      "Mastered требует трёх уверенных ответов на разные задания минимум в двух подходах.",
    ) +
    '<div class="grid four">' +
    tile("target", "Точность", acc) +
    tile(
      "timer",
      "В среднем",
      Math.round(h.reduce((s, x) => s + x.sec, 0) / (h.length || 1)) + " с",
      "blue",
    ) +
    tile("check", "Уникальных", first.length, "green") +
    tile(
      "flag",
      "Наугад",
      pct(h.filter((x) => x.g).length, h.length) + "%",
      "orange",
    ) +
    "</div>" +
    box(
      row("Первые ответы", rate(first)) +
        row("Повторные", rate(rep)) +
        row("Последние ответы", rate(Object.values(qh).map((a) => a.at(-1)))) +
        row("Mastery", master.length + " / " + cs.length) +
        weakList(),
    ) +
    chart() +
    history() +
    box(
      "<h3>Карта знаний</h3>" +
        join(
          weeks,
          (w) =>
            "<details><summary>" +
            names[w] +
            " · " +
            rate(h.filter((x) => wk(C[Q[x.id].c].l) === w)) +
            "</summary>" +
            join(wc(w), (c) =>
              row(
                B(
                  C[c].n,
                  "focus " + c,
                  status(ch[c]) === "Weak"
                    ? "bad"
                    : master.includes(c)
                      ? "ok"
                      : "link",
                ),
                status(ch[c]) + " · " + rate(ch[c] || []),
              ),
            ) +
            "</details>",
        ) +
        "<h3>Частые ошибки</h3>" +
        join(
          Object.entries(qh)
            .map(([q, a]) => [q, a.filter((x) => !x.ok).length])
            .filter((x) => x[1])
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8),
          ([q, n]) => row(B(esc(Q[q].s), "single " + q, "link"), n),
        ),
    )
  );
}
function settings() {
  return (
    title("Settings") +
    box(
      '<label>Имя<input id="name" maxlength="36" value="' +
        esc(p.name) +
        '"></label>' +
        B("Сменить тему", "theme") +
        '<label><input type="checkbox" id="translate" ' +
        (p.translate ? "checked" : "") +
        "> Раскрывать перевод до ответа в практике</label>" +
        B("Экспорт JSON", "export") +
        '<label>Импорт прогресса<input type="file" accept=".json" id="import"></label><p>Прогресс хранится в этом браузере. Перед очисткой данных сделай экспорт.</p>',
    ) +
    box(
      "<h3>SocioPrep</h3><p>" +
        subject +
        " · " +
        date +
        "</p><p>" +
        bank.length +
        " вопросов · " +
        cs.length +
        " карточек · " +
        Z.length +
        " заданий v0</p>" +
        small(
          "Для установки открой меню браузера и выбери установку приложения. Офлайн-копия готова после первой загрузки и кэширования.",
        ),
    )
  );
}

function render(scroll = true) {
  calc();
  initPath();
  save();
  document.body.className = p.theme;
  let body = (
    { run, result, cards: card, match: matchingUI }[view] ||
    [
      home,
      plan,
      lectures,
      flash,
      practice,
      () => examPage(false),
      () => examPage(true),
      errors,
      quick,
      stats,
      settings,
      photoPage,
    ][page]
  )();
  $("#app").innerHTML =
    '<aside><div class="brand"><img src="/icon.svg">SocioPrep</div><nav>' +
    join(
      [0, 1, 2, 3, 4, 5, 6, 11, 7, 8, 9, 10],
      (i) =>
        (i === 0
          ? small("ОСНОВНОЕ")
          : i === 4
            ? small("ТРЕНИРОВКА")
            : i === 9
              ? small("ПРОФИЛЬ")
              : "") +
        B(
          I(ni[i]) + nav[i] + (i === 7 && mist.length ? tag(mist.length) : ""),
          "go " + i,
          page === i ? "active" : "",
        ),
    ) +
    '</nav><div class="user"><span>' +
    esc(p.name.slice(0, 1).toUpperCase()) +
    "</span><div>" +
    esc(p.name) +
    small("Гость · сохранено в браузере") +
    '</div></div></aside><div class="shade" data-do="menu"></div><main><header>' +
    B(I("menu"), "menu", "mobile") +
    "<b>" +
    nav[page] +
    '</b><span class="crumb">' +
    I("chevron-right") +
    subject +
    '</span><div class="grow"></div>' +
    (p.run && view !== "run" ? B("Продолжить", "resume") : "") +
    '<span class="streak">' +
    I("flame") +
    streak +
    "</span>" +
    B(
      I(p.theme === "dark" ? "sun" : "moon"),
      "theme",
      "plain",
      "Сменить тему",
    ) +
    '</header><div class="content">' +
    body +
    "</div></main>";
  createIcons({ icons });
  if (scroll) scrollTo(0, 0);
  applySearch();
  tick();
}
function applySearch() {
  all(".filter").forEach(
    (el) =>
      (el.hidden = !el.textContent
        .toLowerCase()
        .includes(search.toLowerCase())),
  );
}
function toggle(arr, x) {
  if (arr.includes(x)) arr.splice(arr.indexOf(x), 1);
  else arr.push(x);
}
function goTo(i) {
  page = +i;
  lecture = filter = search = view = week = difficulty = "";
  kind = "Все";
  render();
}
function learn(l, c) {
  page = 2;
  lecture = p.last = l;
  if (!c && isLesson(l) && stage(l) >= 0) p.activeLesson = l;
  view = search = "";
  render();
  if (c) $("#c" + CSS.escape(c)).scrollIntoView({ block: "center" });
}
function act(str) {
  let [a, b, d] = str.split(" "),
    r = p.run,
    q = r?.ids[r.i];
  switch (a) {
    case "photos": {
      const ids =
        b === "all"
          ? uniquePhotos
          : photoIds.filter((q) => Q[q].variant === +b);
      return start("Сливы", "", d === "mix" ? shuffle(ids) : ids);
    }
    case "menu":
      document.body.classList.toggle("open");
      return;
    case "go":
      return goTo(b);
    case "theme":
      p.theme = p.theme === "dark" ? "light" : "dark";
      break;
    case "step":
      return step(b, +d);
    case "replan":
      if (
        confirm(
          "Обновить порядок и даты с учётом ошибок? Галочки и текущий урок сохранятся.",
        )
      )
        schedule();
      break;
    case "theory":
      p.read = [...new Set([...p.read, ...L[b].c])];
      mark(b, 0);
      p.activeLesson = b;
      return step(b, 1);
    case "toggle":
      toggle(p[b], d);
      if (b === "todo") p.activeLesson = d.slice(0, -1);
      if (b === "read" && isLesson(C[d].l)) {
        const l = C[d].l;
        if (L[l].c.every((c) => p.read.includes(c))) {
          mark(l, 0);
          p.activeLesson = l;
        } else p.todo = p.todo.filter((x) => x !== l + "0");
      }
      break;
    case "week":
      if (page === 0) {
        page = 2;
        week = b;
        return render();
      }
      week = week === b ? "" : b;
      break;
    case "level":
      level = b;
      break;
    case "learn":
      return learn(b);
    case "focus":
      return learn(C[b].l, b);
    case "read":
      p.read = [...new Set([...p.read, ...L[b].c])];
      break;
    case "errors":
      view = "";
      filter = b;
      page = 7;
      return render();
    case "drill":
      return start("Тренировка", b);
    case "test":
      return start("Контроль", b);
    case "start":
      return start(b);
    case "resume":
      view = "run";
      return render();
    case "jump":
      spend(r);
      r.i = +b;
      return render();
    case "flag":
      toggle(r.exam ? r.flags : p.flags, q);
      break;
    case "conf":
      r.conf[q] = b;
      break;
    case "guess":
      r.g[q] = !r.g[q];
      break;
    case "clear":
      delete r.ans[q];
      break;
    case "pick":
      if (!r.checked[q] && r.orders[q][b] != null) r.ans[q] = r.orders[q][b];
      break;
    case "unknown":
    case "check":
      if (r.exam || r.checked[q]) return;
      if (a === "unknown") r.ans[q] = -1;
      if (r.ans[q] == null) return alert("Выбери ответ.");
      if (r.mode === "Confidence" && !r.conf[q])
        return alert("Укажи уверенность.");
      spend(r);
      record(r, q);
      if (r.mode === "Survival" && r.ans[q] !== Q[q].x) return finish(true);
      break;
    case "next":
      if (!r.checked[q]) return;
      if (r.i + 1 === r.ids.length) return finish(true);
      r.i++;
      r.stamp = now();
      return render();
    case "finish":
      return finish();
    case "report":
      report = p.exams[b];
      view = "result";
      return render();
    case "retry":
      return start(
        "Повторение",
        "",
        report.ids.filter(
          (u) => !Q[u].uncertain && (report.ans[u] !== Q[u].x || report.g[u]),
        ),
      );
    case "masterMore":
      return start(
        "Mastery",
        "",
        shuffle(
          bank.filter(
            (u) =>
              report.ids.some((v) => C[Q[v].c].l === C[Q[u].c].l) &&
              !master.includes(Q[u].c),
          ),
        ).slice(0, 12),
      );
    case "redo":
      return start(
        "Повторение",
        "",
        all(".mist").map((e) => e.dataset.id),
      );
    case "single":
      return start("Повторение", "", [b]);
    case "deck":
      return deck(b);
    case "minutes":
      return deck(filter, false, +b);
    case "allcards":
    case "duecards":
      return deck(filter, a === "duecards");
    case "flip":
      flip = true;
      break;
    case "grade": {
      let c = cards.shift(),
        m =
          [5, 30, 720, 1440][b] *
          (+b < 2 ? 1 : Math.pow(2, Math.min(p.due[c]?.level || 0, 4)));
      p.due[c] = {
        level: +b < 2 ? 0 : (p.due[c]?.level || 0) + 1,
        at: now() + 60000 * Math.min(m, Math.max(30, days() * 360)),
      };
      if (cardLesson) {
        if (+b < 2) cards.push(c);
        p.decks[cardLesson] = cards;
        if (!cards.length) {
          mark(cardLesson, 1);
          delete p.decks[cardLesson];
        }
      } else if (+b === 0 && cards.length > 1) cards.splice(5, 0, c);
      p.grades.push({ c, b, at: now() });
      flip = false;
      return render();
    }
    case "left":
      match.sel = b;
      break;
    case "right":
      if (match.sel === b) {
        match.solved.push(b);
        match.sel = null;
        match.msg = "Верно";
      } else match.msg = "Выбери подходящий термин и попробуй ещё раз";
      break;
    case "range":
      duration = duration === 7 ? 30 : 7;
      break;
    case "print":
      return window.print();
    case "export": {
      let link = document.createElement("a");
      link.href = URL.createObjectURL(
        new Blob([JSON.stringify(p)], { type: "application/json" }),
      );
      link.download = "SocioPrep-" + day() + ".json";
      link.click();
      return;
    }
  }
  render(false);
}
document.addEventListener("click", (e) => {
  let el = e.target.closest("[data-do]");
  if (el) act(el.dataset.do);
});
document.addEventListener("input", (e) => {
  if (e.target.id === "lorenz") {
    let slider = e.target,
      lab = $("#lab");
    let holder = document.createElement("div");
    holder.innerHTML = lorenz(+slider.value);
    lab.querySelector("svg").replaceWith(holder.querySelector("svg"));
    lab
      .querySelectorAll(".row")
      .forEach(
        (r, i) => (r.innerHTML = holder.querySelectorAll(".row")[i].innerHTML),
      );
    return;
  }
  if (e.target.id === "search") {
    search = e.target.value;
    if (page === 2) {
      let i = e.target.selectionStart;
      render(false);
      $("#search").focus();
      $("#search").setSelectionRange(i, i);
    } else applySearch();
  }
});
document.addEventListener("change", async (e) => {
  let el = e.target,
    v = el.value;
  if (el.classList.contains("topic")) {
    let w = wk(v);
    document.querySelector('[data-week="' + w + '"]').checked = all(".topic")
      .filter((x) => wk(x.value) === w)
      .every((x) => x.checked);
  }
  if (el.dataset.week)
    return all(".topic")
      .filter((t) => wk(t.value) === el.dataset.week)
      .forEach((t) => (t.checked = el.checked));
  switch (el.id) {
    case "lec":
      filter = v;
      break;
    case "kind":
      kind = v;
      break;
    case "difficulty":
      difficulty = v;
      break;
    case "hours":
      p.hours = Math.min(16, Math.max(0.5, +v || 1));
      schedule(planOrder());
      break;
    case "reverse":
      reverse = el.checked;
      return;
    case "translate":
      p.translate = el.checked;
      break;
    case "name":
      p.name = v.trim() || "Студент";
      break;
    case "series":
      series = v;
      break;
    case "import": {
      let old = p;
      try {
        let x = JSON.parse(await el.files[0].text());
        if (
          !x ||
          typeof x.name !== "string" ||
          !["light", "dark"].includes(x.theme) ||
          !Array.isArray(x.marks) ||
          !Array.isArray(x.flags) ||
          !Array.isArray(x.h) ||
          !x.h.every((y) => Q[y.id]) ||
          !Array.isArray(x.exams) ||
          !Array.isArray(x.read) ||
          /<|>|javascript:/i.test(JSON.stringify(x))
        )
          throw Error();
        if (confirm("Заменить текущий прогресс данными из файла?")) {
          p = { ...structuredClone(initial), ...x };
          render();
        }
      } catch {
        p = old;
        alert("Неверный файл прогресса.");
        render();
      }
      return;
    }
    default:
      return;
  }
  render(false);
});
document.addEventListener("keydown", (e) => {
  if (
    /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.repeat
  )
    return;
  let k = e.key.toLowerCase(),
    r = p.run;
  if (view === "cards" && k === " ") {
    e.preventDefault();
    act("flip");
    return;
  }
  if (view !== "run" || !r) return;
  let q = r.ids[r.i],
    j = "1234abcd".indexOf(k);
  if (e.shiftKey && k === "b" && !r.exam) act("toggle marks " + q);
  else if (j >= 0) act("pick " + (j % 4));
  else if (k === "enter" || k === " ") {
    e.preventDefault();
    if (r.exam) {
      if (k === "enter" && r.i + 1 < r.ids.length) act("jump " + (r.i + 1));
    } else if (k === "enter" || (r.ans[q] != null && !r.checked[q]))
      act(r.checked[q] ? "next" : "check");
  } else if (!r.exam && k === "g" && !r.checked[q]) act("guess");
});
function tick() {
  let r = p.run,
    t = $("#timer");
  if (r?.end && now() >= r.end) return finish(true);
  if (view === "cards" && reviewUntil && now() >= reviewUntil) {
    reviewUntil = 0;
    return goTo(8);
  }
  if (t) {
    let end = view === "cards" ? reviewUntil : r?.end;
    t.textContent = end
      ? time(Math.max(0, Math.ceil((end - now()) / 1000)))
      : "";
  }
}
let lastInput = now();
for (let ev of ["pointerdown", "keydown", "scroll"])
  window.addEventListener(ev, () => (lastInput = now()));
setInterval(() => {
  if (!document.hidden && now() - lastInput < 120000 && (page !== 0 || view)) {
    p.seconds++;
    if (p.seconds % 5 === 0) save();
  }
  tick();
}, 1000);
window.addEventListener("pagehide", () => {
  if (JSON.parse(localStorage.getItem(key) || "{}").run?.end === p.run?.end)
    save();
});
render();
if ("serviceWorker" in navigator && import.meta.env.PROD)
  navigator.serviceWorker.register("/sw.js");
