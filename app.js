const $ = (id) => document.getElementById(id),
  iso = (d) => d.toLocaleDateString("sv"),
  pd = (s) => new Date(s + "T00:00");
const ld = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || d;
    } catch (e) {
      return d;
    }
  },
  sv = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
const TODAY = iso(new Date());
// [name, minReps, maxReps, unit, restSeconds]
const P = {
  A: [
    ["Dumbbell bench press", 8, 12, "", 150],
    ["Goblet squat", 10, 15, "", 150],
    ["One-arm dumbbell row", 10, 15, "side", 120],
    ["Dumbbell Romanian deadlift", 10, 15, "", 150],
    ["Seated dumbbell shoulder press", 8, 12, "", 150],
    ["Plank", 30, 60, "sec", 60],
    ["Pallof press", 10, 12, "side", 90, "band"],
  ],
  B: [
    ["Incline dumbbell bench press", 8, 12, "", 150],
    ["Bulgarian split squat", 8, 12, "leg", 150],
    ["Band lat pulldown", 10, 15, "", 90, "band"],
    ["Dumbbell reverse fly", 12, 20, "", 90],
    ["Kettlebell swing", 12, 20, "", 90, "kb"],
    ["Dumbbell biceps curl", 10, 15, "", 90],
    ["Overhead dumbbell triceps extension", 10, 15, "", 90],
  ],
};
const PH = {
  "Pallof press": ["img/pallof-press-0.jpg", "img/pallof-press-1.jpg"],
  "Band lat pulldown": ["img/band-lat-pulldown-0.jpg", "img/band-lat-pulldown-1.jpg"],
  "Dumbbell bench press": ["img/dumbbell-bench-press-0.jpg", "img/dumbbell-bench-press-1.jpg"],
  "Goblet squat": ["img/goblet-squat-0.jpg", "img/goblet-squat-1.jpg"],
  "One-arm dumbbell row": ["img/one-arm-dumbbell-row-0.jpg", "img/one-arm-dumbbell-row-1.jpg"],
  "Dumbbell Romanian deadlift": [
    "img/dumbbell-romanian-deadlift-0.jpg",
    "img/dumbbell-romanian-deadlift-1.jpg",
  ],
  "Seated dumbbell shoulder press": [
    "img/seated-dumbbell-shoulder-press-0.jpg",
    "img/seated-dumbbell-shoulder-press-1.jpg",
  ],
  Plank: ["img/plank-0.jpg", "img/plank-1.jpg"],
  "Incline dumbbell bench press": [
    "img/incline-dumbbell-bench-press-0.jpg",
    "img/incline-dumbbell-bench-press-1.jpg",
  ],
  "Bulgarian split squat": ["img/bulgarian-split-squat-0.jpg", "img/bulgarian-split-squat-1.jpg"],
  "Dumbbell reverse fly": ["img/dumbbell-reverse-fly-0.jpg", "img/dumbbell-reverse-fly-1.jpg"],
  "Weighted glute bridge": ["img/weighted-glute-bridge-0.jpg", "img/weighted-glute-bridge-1.jpg"],
  "Kettlebell swing": ["img/kettlebell-swing-0.jpg", "img/kettlebell-swing-1.jpg"],
  "Dumbbell biceps curl": ["img/dumbbell-biceps-curl-0.jpg", "img/dumbbell-biceps-curl-1.jpg"],
  "Overhead dumbbell triceps extension": [
    "img/overhead-dumbbell-triceps-extension-0.jpg",
    "img/overhead-dumbbell-triceps-extension-1.jpg",
  ],
};
const STANDARD_LINKS = {
  "Dumbbell bench press": ["dumbbell-bench-press", "Exact movement"],
  "Goblet squat": ["goblet-squat", "Exact movement"],
  "One-arm dumbbell row": ["dumbbell-row", "Dumbbell row reference"],
  "Dumbbell Romanian deadlift": ["dumbbell-romanian-deadlift", "Exact movement"],
  "Seated dumbbell shoulder press": ["seated-dumbbell-shoulder-press", "Exact movement"],
  Plank: ["plank", "Time standard"],
  "Pallof press": ["", "No direct standard"],
  "Incline dumbbell bench press": ["incline-dumbbell-bench-press", "Exact movement"],
  "Bulgarian split squat": ["dumbbell-bulgarian-split-squat", "Dumbbell variation"],
  "Band lat pulldown": ["lat-pulldown", "Cable reference; band resistance differs"],
  "Dumbbell reverse fly": ["dumbbell-reverse-fly", "Exact movement"],
  "Kettlebell swing": ["", "No direct standard"],
  "Dumbbell biceps curl": ["dumbbell-curl", "Exact movement"],
  "Overhead dumbbell triceps extension": ["dumbbell-tricep-extension", "Dumbbell triceps extension reference"],
};
const standardUrl = (name) => STANDARD_LINKS[name] && STANDARD_LINKS[name][0]
  ? `https://strengthlevel.com/strength-standards/${STANDARD_LINKS[name][0]}`
  : "https://strengthlevel.com/strength-standards";
const fig = (k) =>
  `<div class="figs">${[0, 1].map((n) => `<img data-k="${k}" data-n="${n}" src="${PH[k][n]}" alt="${k}: ${n ? "end" : "start"} position (tap to zoom)">`).join("")}</div>`;
const tg = (p) =>
  p[3] == "sec" ? `${p[1]}–${p[2]} sec` : `${p[1]}–${p[2]} reps${p[3] ? " / " + p[3] : ""}`;
const BAND = ["Light", "Medium", "Light + Medium", "Heavy", "Medium + Heavy", "All 3 bands"],
  KBL = ["10 lb", "15 lb", "20 lb", "30 lb"], // your kettlebells, light to heavy
  KBS = ["10", "15", "20", "30"],
  isB = (p) => p[5] == "band" || p[5] == "kb",
  lad = (p) => (p[5] == "kb" ? KBL : BAND),
  kind = (p) => (p[5] == "kb" ? "kettlebell" : "band"),
  BN = new Set([...P.A, ...P.B].filter(isB).map((p) => p[0])),
  LADN = {};
[...P.A, ...P.B].filter(isB).forEach((p) => (LADN[p[0]] = lad(p)));
const wt = (p, w) => (isB(p) ? lad(p)[w - 1] || "" : `${w} ${S.unit}`),
  nxt = (p, W) =>
    isB(p) ? lad(p)[Math.min(lad(p).length, W + 1) - 1] : `${+(W + STEP()).toFixed(2)} ${S.unit}`;
const escapeHtml = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const validDate = (s) =>
  typeof s == "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(pd(s).getTime()) && iso(pd(s)) == s;
function validWorkout(h) {
  if (
    !h ||
    !Number.isSafeInteger(h.id) ||
    h.id <= 0 ||
    !validDate(h.date) ||
    !["A", "B"].includes(h.type) ||
    !Array.isArray(h.exercises) ||
    (h.notes != null && typeof h.notes != "string") ||
    (h.unit != null && !["kg", "lb"].includes(h.unit)) ||
    (h.deload != null && typeof h.deload != "boolean")
  ) return false;
  const seen = new Set();
  return h.exercises.every((e) => {
    if (!e || typeof e.name != "string" || !e.name.trim() || seen.has(e.name) || !Array.isArray(e.sets)) return false;
    seen.add(e.name);
    return e.sets.every((s) =>
      s &&
      (typeof s.w == "string" || typeof s.w == "number") &&
      (typeof s.r == "string" || typeof s.r == "number") &&
      (s.w === "" || Number.isFinite(Number(s.w))) &&
      Number.isFinite(Number(s.r)) &&
      +s.r >= 0 &&
      (s.d == null || typeof s.d == "boolean"),
    );
  });
}
function editableWorkout(h) {
  return validWorkout(h) && h.exercises.length == P[h.type].length &&
    P[h.type].every((p) => h.exercises.some((e) => e.name == p[0]));
}
function validSettings(s) {
  return !!s &&
    ["kg", "lb"].includes(s.unit) &&
    validDate(s.start) &&
    Array.isArray(s.days) &&
    s.days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6) &&
    new Set(s.days).size == s.days.length &&
    (s.deload == null || typeof s.deload == "boolean");
}
let S = ld("sl2_set", { unit: "kg", start: TODAY, days: [1, 3, 5] });
if (!validSettings(S)) S = { unit: "kg", start: TODAY, days: [1, 3, 5] };
const validReferenceProfile = (r) => !!r &&
  ["male", "female"].includes(r.sex) &&
  (r.age === "" || (Number.isInteger(+r.age) && +r.age >= 13 && +r.age <= 100)) &&
  (r.bodyWeight === "" || (Number.isFinite(+r.bodyWeight) && +r.bodyWeight > 0)) &&
  (r.level == null || (Number.isInteger(+r.level) && +r.level >= 0 && +r.level <= 4)) &&
  ["kg", "lb"].includes(r.unit) && !!r.targets && typeof r.targets == "object" &&
  Object.values(r.targets).every((t) => t && Number.isFinite(+t.value) && +t.value > 0 && ["kg", "lb", "sec", "reps"].includes(t.unit));
let R = ld("sl2_ref", { sex: "female", age: "", bodyWeight: "", unit: S.unit, level: 2, targets: {} });
if (!validReferenceProfile(R)) R = { sex: "female", age: "", bodyWeight: "", unit: S.unit, level: 2, targets: {} };
if (R.level == null) R.level = 2;
let SL = null, SLLoaded = false;
const LEVELS = ["Beginner", "Novice", "Intermediate", "Advanced", "Elite"];
function interpolateStandards(rows, start, step, value, level) {
  if (!Array.isArray(rows) || !rows.length || !Number.isFinite(value)) return null;
  const pos = (value - start) / step;
  if (pos < 0 || pos > rows.length - 1) return null;
  const lo = Math.floor(pos), hi = Math.ceil(pos), frac = pos - lo;
  return rows[lo][level] * (1 - frac) + rows[hi][level] * frac;
}
function standardAt(name, axis) {
  const data = SL && SL.exercises && SL.exercises[name], profile = R;
  if (!data || !data[profile.sex] || (name == "Band lat pulldown")) return null;
  const sexData = data[profile.sex], level = +profile.level;
  if (axis == "age") return profile.age === "" ? null : interpolateStandards(sexData.age, 15, 5, +profile.age, level);
  if (axis == "bodyweight") {
    if (profile.bodyWeight === "") return null;
    const lb = +profile.bodyWeight * (profile.unit == "kg" ? 2.20462 : 1),
      start = profile.sex == "male" ? 110 : 90;
    return interpolateStandards(sexData.bodyweight, start, 10, lb, level);
  }
  return null;
}
function standardDisplay(name, axis) {
  const data = SL && SL.exercises && SL.exercises[name], value = standardAt(name, axis);
  if (!data || value == null) return null;
  const factor = data.metric == "weight" && (data.unit || SL.unit) == "lb" && S.unit == "kg"
      ? 1 / 2.20462
      : data.metric == "weight" && (data.unit || SL.unit) == "kg" && S.unit == "lb"
        ? 2.20462
        : 1,
    unit = data.metric == "weight" ? S.unit : data.metric;
  return `${Math.round(value * factor * 10) / 10} ${unit}`;
}
function standardSummary(name) {
  if (!SL) return SLLoaded ? "Local StrengthLevel chart data unavailable." : "Loading local StrengthLevel chart data…";
  if (!SL.exercises || !SL.exercises[name]) return "No direct StrengthLevel chart for this variation.";
  const age = R.age === "" ? "enter age" : standardDisplay(name, "age") || "age outside chart range",
    body = R.bodyWeight === "" ? "enter body weight" : standardDisplay(name, "bodyweight") || "body weight outside chart range";
  return `Age <b>${age}</b><br>Bodyweight <b>${body}</b>`;
}
let H = (Array.isArray(ld("sl2_hist", [])) ? ld("sl2_hist", []) : []).filter(validWorkout),
  cur,
  calM = new Date();
calM.setDate(1);

function nextType() {
  if (!H.length) return "A";
  const l = [...H].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)[0];
  return l.type == "A" ? "B" : "A";
}
// Plan rolls forward: logged days are done, past training days without a log are missed (they don't use up a session), and the A/B sequence continues from the last workout you logged.
function sched() {
  const m = {};
  if (!S.start || !S.days.length) return m;
  const by = {};
  [...H]
    .sort((a, b) => a.id - b.id)
    .forEach((h) => {
      if (h.date >= S.start && !by[h.date]) by[h.date] = h;
    });
  const total = S.days.length * 12,
    d = pd(S.start);
  let n = 0,
    nt = nextType();
  for (let i = 0; i < 730; i++) {
    const k = iso(d),
      L = by[k];
    if (L) {
      n++;
      m[k] = { t: L.type, n, st: "done" };
    } else if (S.days.includes(d.getDay())) {
      if (k < TODAY) m[k] = { t: "", n: 0, st: "missed" };
      else if (n < total) {
        n++;
        m[k] = { t: nt, n, st: "plan" };
        nt = nt == "A" ? "B" : "A";
      }
    }
    d.setDate(d.getDate() + 1);
    if (k >= TODAY && n >= total) break;
  }
  return m;
}
// week number comes from sessions actually done, so missed days never advance the plan
function sessInfo(date) {
  const n = H.filter((h) => h.date >= S.start && h.date < date).length + 1,
    week = Math.ceil(n / Math.max(1, S.days.length)),
    deload = S.deload !== false && week > 2 && week % 6 == 0;
  return { n, week, deload, sets: deload || week <= 2 ? 2 : 3 };
}
function newForm(t, date) {
  const d = date || (cur && cur.date) || TODAY,
    inf = sessInfo(d);
  cur = {
    type: t,
    date: d,
    deload: inf.deload,
    sets: inf.sets,
    ex: P[t].map(() => Array.from({ length: inf.sets }, () => ({ w: "", r: "", d: false }))),
  };
}
// weights are converted on read, so switching kg/lb never changes what was saved
const cvw = (h, n, w) =>
  !w || BN.has(n) || !h.unit || h.unit == S.unit
    ? w
    : String(Math.round(+w * (h.unit == "kg" ? 2.20462 : 1 / 2.20462) * 2) / 2);
const cvs = (h, e) => e.sets.map((s) => ({ ...s, w: cvw(h, e.name, s.w) }));
function lastH(name) {
  for (const h of H) {
    if (h.deload || (cur && (h.id == cur.editId || h.date > cur.date))) continue;
    const e = h.exercises.find((e) => e.name == name),
      ss = e ? cvs(h, e).filter((s) => +s.r > 0) : [];
    if (ss.length) return { s: ss, d: h.date };
  }
  return null;
}
function last(name) {
  const x = lastH(name);
  return x ? x.s : null;
}
// second line of the blue banner: what you did last time
function lastLine(p) {
  const x = lastH(p[0]);
  if (!x) return "";
  const sec = p[3] == "sec",
    ss = x.s,
    same = ss.every((s) => s.w == ss[0].w),
    w = (s) => (s.w && !sec ? `${escapeHtml(wt(p, s.w))} × ` : ""),
    t = same
      ? `${w(ss[0])}${ss.map((s) => s.r).join(" · ")}${sec ? " sec" : " reps"}`
      : ss.map((s) => w(s) + s.r).join(" · "),
    dt = pd(x.d).toLocaleDateString("en", { month: "short", day: "numeric" });
  return `<div class="lt">🕰️ <b>Last time</b> (${dt}): ${t}</div>`;
}
function tgt(p, pg) {
  const sec = p[3] == "sec",
    u = sec ? "sec" : "reps";
  let t;
  if (cur.deload)
    return `<div class="tgt">🌿 <b>Deload week:</b> ${pg && pg.W ? wt(p, pg.W) + " " : ""}${cur.sets} easy sets of ${p[1]} ${u}. Stop 3–4 reps before failure.${lastLine(p)}</div>`;
  if (!pg)
    t = sec
      ? `hold ${p[1]}–${p[2]} sec per set`
      : `choose ${isB(p) ? "a " + kind(p) : "a weight"} you can ${isB(p) ? "do" : "lift"} for ${p[1]} reps on every set, then build up to ${p[2]}`;
  else {
    const g = Array.from({ length: cur.sets }, (_, j) => sug(p, j)),
      same = g.every((x) => x.w == g[0].w),
      w = (x) => (x.w ? `${wt(p, x.w)} × ` : "");
    t = same
      ? `${w(g[0])}${g.map((x) => x.r).join(" · ")} ${u}`
      : g.map((x) => w(x) + x.r).join(" · ");
    if (pg.ready) t += isB(p) ? " (heavier " + kind(p) + ")" : " (weight increased)";
  }
  return `<div class="tgt">🎯 <b>Target today:</b> ${t}${lastLine(p)}</div>`;
}
const STEP = () => (S.unit == "kg" ? 2.5 : 5);
// double progression: hold the weight, add reps until every set hits the top of the range, then add weight and restart at the bottom
function prog(p) {
  const L = last(p[0]);
  if (!L) return null;
  const sec = p[3] == "sec",
    W = sec ? 0 : Math.max(...L.map((s) => +s.w || 0)),
    rs = L.map((s) => +s.r || 0),
    ready = L.length >= 2 && rs.every((r) => r >= p[2]) && !(isB(p) && W >= lad(p).length),
    goal = rs.map((r) => Math.min(p[2], r));
  if (!ready) {
    const i = goal.findIndex((r) => r < p[2]);
    if (i >= 0) goal[i]++;
  }
  while (goal.length < 3) goal.push(p[1]);
  return { W, ready, goal };
}
function sug(p, j) {
  const L = last(p[0]);
  if (!L) return {};
  const g = prog(p);
  if (cur && cur.deload) return { w: p[3] == "sec" ? "" : String(g.W), r: String(p[1]) };
  if (g.ready)
    return {
      w:
        p[3] == "sec"
          ? ""
          : String(isB(p) ? Math.min(lad(p).length, g.W + 1) : +(g.W + STEP()).toFixed(2)),
      r: String(p[1]),
    };
  const o = L[j] || L[L.length - 1];
  return { w: o.w, r: String(g.goal[j] != null ? g.goal[j] : g.goal[g.goal.length - 1]) };
}
const fmt = (s, n) =>
  s.w !== "" && s.w != null
    ? BN.has(n)
      ? `${escapeHtml(LADN[n][s.w - 1] || "?")} × ${escapeHtml(s.r)}`
      : `${escapeHtml(s.w)}×${escapeHtml(s.r)}`
    : `${escapeHtml(s.r)}${n == "Plank" ? " s" : ""}`;
const stp = (f, v, ph) =>
  `<div class="st"><button data-f="${f}" data-a="-" aria-label="Decrease">−</button><input inputmode="decimal" data-f="${f}" value="${v}" placeholder="${ph}"><button data-f="${f}" data-a="+" aria-label="Increase">+</button></div>`;
const bst = (v, lv, L) =>
  `<div class="st"><button data-f="w" data-a="-" aria-label="Lighter band">−</button><input data-f="w" readonly value="${L[v - 1] || ""}" placeholder="${L[lv - 1] || "Level"}"><button data-f="w" data-a="+" aria-label="Heavier band">+</button></div>`;
const setRow = (s, j, l, sec, band) =>
  `<div class="set${sec ? " sec" : ""}${s.d ? " done" : ""}" data-j="${j}"><span class="sn">${j + 1}</span>${sec ? "" : band ? bst(s.w, l && l.w, band) : stp("w", s.w, (l && l.w) || S.unit)}${stp("r", s.r, (l && l.r) || "")}<button class="chk" data-a="d" aria-label="Mark set done">✓</button></div>`;

function renderEx() {
  $("workoutDate").value = cur.date;
  $("unit").value = S.unit;
  document
    .querySelectorAll("#typeSeg button")
    .forEach((b) => b.classList.toggle("on", b.dataset.t == cur.type));
  const sc = sched()[cur.date];
  $("sched").textContent =
    sc && sc.t
      ? `${sc.st == "done" ? "Logged" : "Scheduled"}: Workout ${sc.t} · session ${sc.n} of ${S.days.length * 12}`
      : sc
        ? "Missed session: log it now to stay on track."
        : "Rest day on your schedule — train only if you feel recovered.";
  {
    const inf = sessInfo(cur.date);
    $("sched").textContent += ` · Week ${inf.week} of ${Math.max(12, inf.week)}${inf.deload ? " · deload week" : ""}`;
    if (cur.editId) $("sched").textContent = "Editing the workout from " + cur.date;
    $("saveWorkout").textContent = cur.editId ? "Update workout" : "Save workout";
  }
  const rdy = P[cur.type].filter((p) => {
    const g = prog(p);
    return g && g.ready && !cur.deload;
  });
  $("prog").innerHTML = rdy.length
    ? `<div class="notice ok">⬆ <b>Time to increase weight.</b> You hit the top of the rep range on every set last time:<br>${rdy.map((p) => (p[3] == "sec" ? `${p[0]}: make it harder` : `${p[0]}: ${wt(p, prog(p).W)} → ${nxt(p, prog(p).W)}, restart at ${p[1]} reps`)).join("<br>")}</div>`
    : "";
  $("exerciseList").innerHTML = P[cur.type]
    .map((p, i) => {
      const L = last(p[0]),
        sec = p[3] == "sec",
        pg = prog(p),
        nw = pg ? +(pg.W + STEP()).toFixed(2) : 0,
        cs = cur.ex[i].filter((s) => s.d && s.r !== ""),
        live = cs.length >= Math.min(3, cur.sets) && cs.every((s) => +s.r >= p[2] && (sec || s.w === cs[0].w)),
        bd = !pg || cur.deload
          ? ""
          : pg.ready
            ? `<span class="pill up">⬆ Increase weight: ${sec ? "make it harder (add load or a harder variation)" : `${wt(p, pg.W)} → ${nxt(p, pg.W)}, restart at ${p[1]} reps`}</span>`
            : "",
        tb = tgt(p, pg);
      return `<div class="exercise" data-i="${i}"><div class="exhead">${fig(p[0])}<div><div class="exercise-name">${p[0]}</div><div class="target">${cur.sets} sets · ${tg(p)}</div><div class="target">Rest ${p[4] >= 150 ? "2–3 min" : "60–120 sec"} between sets</div>${bd}</div></div>${tb}
 <div class="sethead${sec ? " sec" : ""}"><span></span>${sec ? "" : `<span>${isB(p) ? (p[5] == "kb" ? "Kettlebell" : "Band") : `Weight (${S.unit})`}</span>`}<span>${sec ? "Time (sec)" : "Reps"}</span><span></span></div>
 ${cur.ex[i].map((s, j) => setRow(s, j, Object.assign({ r: String(p[1]) }, sug(p, j)), sec, isB(p) && lad(p))).join("")}${live ? `<div class="notice ok">✅ Top of the range on every set. Next session: ${sec ? "make it harder" : `increase to ${nxt(p, +cs[0].w || 0)}`}.</div>` : ""}
 <div class="actions"><button class="secondary sm" data-a="add">+ Add set</button>${L ? '<button class="secondary sm" data-a="copy">Fill suggested</button>' : ""}</div></div>`;
    })
    .join("");
}

$("exerciseList").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const ex = b.closest(".exercise"),
    i = +ex.dataset.i,
    p = P[cur.type][i],
    l = last(p[0]);
  if (b.dataset.a == "add") {
    cur.ex[i].push({ w: "", r: "", d: false });
    renderEx();
    return;
  }
  if (b.dataset.a == "copy") {
    cur.ex[i] = cur.ex[i].map((s, j) => {
      const g = sug(p, j);
      return { w: g.w || "", r: g.r || "", d: false };
    });
    renderEx();
    return;
  }
  const row = b.closest(".set"),
    j = +row.dataset.j,
    s = cur.ex[i][j],
    ref = sug(p, j);
  if (b.dataset.a == "d") {
    s.d = !s.d;
    if (s.d) {
      if (s.w === "") s.w = ref.w || "";
      if (s.r === "") s.r = ref.r || "";
      startRest(p[4]);
    }
    renderEx();
    return;
  }
  const f = b.dataset.f,
    st = f == "w" ? (isB(p) ? 1 : STEP()) : 1,
    base = s[f] !== "" ? +s[f] : +ref[f] || 0;
  const nv = Math.round((base + (b.dataset.a == "+" ? st : -st)) * 100) / 100,
    bd2 = f == "w" && isB(p);
  s[f] = String(bd2 ? Math.min(lad(p).length, Math.max(1, nv)) : Math.max(0, nv));
  row.querySelector(`input[data-f="${f}"]`).value = bd2 ? lad(p)[s[f] - 1] : s[f];
});
$("exerciseList").addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.f) {
    const r = t.closest(".set");
    cur.ex[+r.closest(".exercise").dataset.i][+r.dataset.j][t.dataset.f] = t.value;
  }
});

let tm = null,
  left = 0;
function showT() {
  $("timer").classList.remove("hidden");
  $("tt").textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
}
function startRest(sec) {
  clearInterval(tm);
  left = sec;
  showT();
  tm = setInterval(() => {
    left--;
    if (left <= 0) {
      clearInterval(tm);
      $("timer").classList.add("hidden");
      try {
        navigator.vibrate && navigator.vibrate(250);
      } catch (e) {}
    } else showT();
  }, 1000);
}
$("skip").onclick = () => {
  clearInterval(tm);
  $("timer").classList.add("hidden");
};

const msg = (t) => {
  $("msg").textContent = t;
  setTimeout(() => ($("msg").textContent = ""), 3000);
};
$("saveWorkout").onclick = () => {
  const ex = P[cur.type].map((p, i) => ({
    name: p[0],
    // Empty boxes fall back to the placeholder (suggested) values. Sets with no input and no tick are skipped.
    sets: cur.ex[i]
      .map((s, j) => {
        if (s.w === "" && s.r === "" && !s.d) return null;
        const ph = Object.assign({ r: String(p[1]) }, sug(p, j));
        return {
          w: s.w !== "" ? s.w : p[3] == "sec" ? "" : ph.w || "",
          r: s.r !== "" ? s.r : ph.r,
          d: s.d,
        };
      })
      .filter(Boolean),
  }));
  if (!ex.some((e) => e.sets.length) || !cur.date) {
    msg("Enter at least one set and a date first.");
    return;
  }
  if (cur.editId) H = H.filter((h) => h.id != cur.editId);
  H.unshift({
    deload: cur.deload,
    id: Date.now(),
    date: cur.date,
    type: cur.type,
    exercises: ex,
    notes: $("sessionNotes").value.trim(),
    unit: S.unit,
  });
  H.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  sv("sl2_hist", H);
  $("sessionNotes").value = "";
  newForm(nextType(), TODAY);
  renderAll();
  msg("Saved ✓");
};
$("clearWorkout").onclick = () => {
  newForm(cur.type);
  $("sessionNotes").value = "";
  renderEx();
};
$("typeSeg").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    newForm(b.dataset.t);
    renderEx();
  }
};
$("workoutDate").onchange = (e) => {
  cur.date = e.target.value || TODAY;
  renderEx();
};
$("unit").onchange = (e) => {
  S.unit = e.target.value;
  sv("sl2_set", S);
  renderEx();
  renderProgress();
};

function renderCal() {
  const sc = sched();
  $("startDate").value = S.start;
  $("dayChips").innerHTML = [
    ["Sun", 0],
    ["Mon", 1],
    ["Tue", 2],
    ["Wed", 3],
    ["Thu", 4],
    ["Fri", 5],
    ["Sat", 6],
  ]
    .map(
      ([l, v]) =>
        `<button class="chip${S.days.includes(v) ? " on" : ""}" data-v="${v}">${l}</button>`,
    )
    .join("");
  $("monthLbl").textContent = calM.toLocaleDateString("en", { month: "long", year: "numeric" });
  const keys = Object.keys(sc).sort(),
    end = keys.length ? keys[keys.length - 1] : S.start,
    y = calM.getFullYear(),
    m = calM.getMonth(),
    off = calM.getDay(),
    n = new Date(y, m + 1, 0).getDate();
  let h =
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
      .map((d) => `<div class="dow">${d}</div>`)
      .join("") + "<div></div>".repeat(off);
  for (let d = 1; d <= n; d++) {
    const k = iso(new Date(y, m, d)),
      s = sc[k],
      inP = k >= S.start && k <= end,
      ok = s && s.st == "done",
      ms = s && s.st == "missed",
      T = ms ? nextType() : s && s.t;
    h += `<div class="day${k == TODAY ? " today" : ""}${s ? (ms ? " miss" : " t" + s.t) : ""}"${s && !ok ? ` data-d="${k}" data-t="${T}" role="button" tabindex="0" aria-label="${ms ? "Missed session" : "Workout " + s.t} on ${k}"` : ""}><span class="dn">${d}</span>${s ? (ms ? "<em>Missed</em>" : `<b>${s.t}</b>`) : inP ? "<em>Rest</em>" : ""}${ok ? "<i>✓</i>" : ""}</div>`;
  }
  $("cal").innerHTML = h;
  const nx = keys.find((k) => k > TODAY && sc[k].st == "plan"),
    t = sc[TODAY],
    mc = keys.filter((k) => sc[k].st == "missed").length,
    dl = (k) => pd(k).toLocaleDateString("en", { weekday: "long", month: "short", day: "numeric" });
  $("next").innerHTML =
    (t && t.st == "plan"
      ? `<b>Today: Workout ${t.t}</b>`
      : t && t.st == "done"
        ? `<b>Today: Workout ${t.t} logged ✓</b>`
        : TODAY >= S.start && TODAY <= end
          ? "<b>Today: rest day</b>"
          : "<b>No session today</b>") +
    (nx ? `<div class="small muted">Next: ${dl(nx)} · Workout ${sc[nx].t}</div>` : "") +
    (mc
      ? `<div class="small" data-s="u16">⚠ ${mc} missed session${mc > 1 ? "s" : ""}. Nothing is skipped: the A/B sequence continues with Workout ${nextType()} and the program now ends ${dl(end)}. Tap a missed day to log it late.</div>`
      : "");
}
$("cal").onclick = (e) => {
  const d = e.target.closest(".day[data-d]");
  if (d) {
    newForm(d.dataset.t, d.dataset.d);
    renderEx();
    go("workout");
  }
};
$("dayChips").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const v = +b.dataset.v;
  S.days = S.days.includes(v) ? S.days.filter((x) => x != v) : [...S.days, v];
  sv("sl2_set", S);
  renderAll();
};
$("startDate").onchange = (e) => {
  S.start = e.target.value || TODAY;
  sv("sl2_set", S);
  calM = pd(S.start);
  calM.setDate(1);
  renderAll();
};
$("prevM").onclick = () => {
  calM.setMonth(calM.getMonth() - 1);
  renderCal();
};
$("nextM").onclick = () => {
  calM.setMonth(calM.getMonth() + 1);
  renderCal();
};

function renderHistory() {
  const el = $("historyList");
  if (!H.length) {
    el.innerHTML =
      '<div class="empty">No workouts saved yet. Your first entry will appear here.</div>';
    return;
  }
  el.innerHTML = H.map((h) => {
    const vol = h.exercises.reduce(
      (a, e) =>
        a + (BN.has(e.name) ? 0 : cvs(h, e).reduce((b, s) => b + (+s.w || 0) * (+s.r || 0), 0)),
      0,
    );
    return `<div class="hi"><div class="row"><div><b>${escapeHtml(h.date)}</b> <span class="pill">Workout ${escapeHtml(h.type)}</span>${vol ? ` <span class="small muted">${Math.round(vol)} ${S.unit} volume</span>` : ""}</div><span>${editableWorkout(h) ? `<button class="secondary sm" data-edit="${h.id}">Edit</button>` : '<span class="small muted">View only · older workout format</span>'} <button class="danger sm" data-del="${h.id}">Delete</button></span></div>${h.exercises.map((e) => `<div class="small" data-s="u5"><b>${escapeHtml(e.name)}:</b> ${e.sets.length ? cvs(h, e).map((s) => fmt(s, e.name)).join(" · ") : '<span class="muted">No sets recorded</span>'}</div>`).join("")}${h.notes ? `<p class="muted small">${escapeHtml(h.notes)}</p>` : ""}</div>`;
  }).join("");
}
function editEntry(id) {
  const h = H.find((x) => x.id == id);
  if (!h || !editableWorkout(h)) return;
  const inf = sessInfo(h.date);
  cur = {
    type: h.type,
    date: h.date,
    editId: h.id,
    deload: !!h.deload,
    sets: inf.sets,
    ex: P[h.type].map((p) => {
      const e = h.exercises.find((e) => e.name == p[0]),
        ss = e ? cvs(h, e).map((s) => ({ w: s.w, r: s.r, d: !!s.d })) : [];
      while (ss.length < inf.sets) ss.push({ w: "", r: "", d: false });
      return ss;
    }),
  };
  $("sessionNotes").value = h.notes || "";
  renderAll();
  go("workout");
}
$("historyList").onclick = (e) => {
  const ed = e.target.closest("[data-edit]");
  if (ed) return editEntry(ed.dataset.edit);
  const b = e.target.closest("[data-del]");
  if (b && confirm("Delete this saved workout?")) {
    H = H.filter((h) => h.id != b.dataset.del);
    sv("sl2_hist", H);
    renderAll();
  }
};

let pm = "top";
const SHORT = ["L", "M", "L+M", "H", "M+H", "All"];
const svgO = (w, h, l) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${l}" data-s="u17">`;
function chart(rows, n) {
  const band = BN.has(n),
    sec = n == "Plank",
    sum = (a) => a.reduce((x, y) => x + y, 0),
    f = (ss) =>
      pm == "top"
        ? Math.max(0, ...ss.map((s) => +(sec ? s.r : s.w) || 0))
        : pm == "vol" && !band && !sec
          ? sum(ss.map((s) => (+s.w || 0) * (+s.r || 0)))
          : sum(ss.map((s) => +s.r || 0)),
    pts = [...rows].reverse().map((r) => ({ d: r.date, v: f(r.sets) }));
  if (pts.length < 2)
    return '<div class="small muted" data-s="u18">Log one more session to see a trend.</div>';
  const W = 320,
    Hh = 130,
    pl = 34,
    pr = 10,
    pt = 12,
    pb = 24,
    vs = pts.map((p) => p.v),
    mn = Math.min(...vs),
    mx = Math.max(...vs),
    lo = mn == mx ? mn - 1 : mn,
    hi = mn == mx ? mx + 1 : mx,
    X = (i) => pl + ((W - pl - pr) * i) / (pts.length - 1),
    Y = (v) => pt + (Hh - pt - pb) * (1 - (v - lo) / (hi - lo)),
    lab = (v) => (pm == "top" && band ? (LADN[n] === KBL ? KBS : SHORT)[v - 1] || "" : String(Math.round(v * 10) / 10));
  return (
    svgO(W, Hh, n + " trend") +
    [...new Set([mn, mx])]
      .map(
        (v) =>
          `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl - 5}" y="${Y(v) + 3}" text-anchor="end" font-size="10" fill="var(--muted)">${lab(v)}</text>`,
      )
      .join("") +
    `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p, i) => X(i) + "," + Y(p.v)).join(" ")}"/>` +
    pts
      .map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.v)}" r="3.5" fill="var(--accent)"/>`)
      .join("") +
    `<text x="${pl}" y="${Hh - 6}" font-size="10" fill="var(--muted)">${pts[0].d.slice(5)}</text><text x="${W - pr}" y="${Hh - 6}" text-anchor="end" font-size="10" fill="var(--muted)">${pts[pts.length - 1].d.slice(5)}</text></svg>`
  );
}
function weekly() {
  const mon = (d) => {
      const x = pd(d);
      x.setDate(x.getDate() - x.getDay());
      return iso(x);
    },
    cnt = {};
  H.forEach((h) => {
    const k = mon(h.date);
    cnt[k] = (cnt[k] || 0) + 1;
  });
  const m = pd(mon(TODAY)),
    ws = [];
  for (let i = 11; i >= 0; i--) {
    const x = new Date(m);
    x.setDate(x.getDate() - 7 * i);
    ws.push(iso(x));
  }
  const g = S.days.length,
    mx = Math.max(g, 1, ...ws.map((w) => cnt[w] || 0)),
    W = 320,
    Hh = 90,
    bw = (W - 12) / 12,
    Y = (v) => Hh - ((Hh - 16) * v) / mx;
  return (
    svgO(W, Hh + 20, "Sessions per week") +
    ws
      .map((w, i) => {
        const v = cnt[w] || 0,
          x = 6 + i * bw + 3;
        return `<rect x="${x}" y="${Y(v)}" width="${bw - 6}" height="${Hh - Y(v)}" rx="3" fill="${v >= g ? "var(--green)" : "var(--accent)"}"/>${v ? `<text x="${x + (bw - 6) / 2}" y="${Y(v) - 3}" text-anchor="middle" font-size="10" fill="var(--muted)">${v}</text>` : ""}`;
      })
      .join("") +
    `<line x1="6" x2="${W - 6}" y1="${Y(g)}" y2="${Y(g)}" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="6" y="${Hh + 14}" font-size="10" fill="var(--muted)">${ws[0].slice(5)}</text><text x="${W - 6}" y="${Hh + 14}" text-anchor="end" font-size="10" fill="var(--muted)">this week</text></svg>`
  );
}
function renderProgress() {
  const dates = [...new Set(H.map((x) => x.date))].sort();
  $("stats").innerHTML =
    `<div class="statgrid"><div class="stat"><div class="muted small">Sessions logged</div><div class="metric">${H.length}</div></div><div class="stat"><div class="muted small">Training days</div><div class="metric">${dates.length}</div></div><div class="stat"><div class="muted small">Last session</div><div class="metric" data-s="u19">${dates.length ? dates[dates.length - 1] : "—"}</div></div></div><h3 data-s="u20">Sessions per week</h3><div class="small muted" data-s="u21">Last 12 weeks · dashed line = your ${S.days.length} planned days (green bar = goal met)</div>${weekly()}`;
  const names = [
    ...new Set([...P.A, ...P.B].map((p) => p[0]).concat(H.flatMap((h) => h.exercises.filter((e) => e.sets.length).map((e) => e.name)))),
  ];
  const benchmarkByExercise = renderBenchmarks();
  $("exerciseProgress").innerHTML =
    (names.length
      ? `<div class="chips">${[
          ["top", "Top set"],
          ["reps", "Total reps"],
          ["vol", "Volume"],
        ]
          .map(
            ([k, l]) => `<button class="chip${pm == k ? " on" : ""}" data-m="${k}">${l}</button>`,
          )
          .join("")}</div>`
      : "") +
      names
        .map((n) => {
          const rows = H.map((h) => ({
              date: h.date,
              u: S.unit,
              sets: (() => {
                const e = h.exercises.find((e) => e.name == n);
                return e ? cvs(h, e) : [];
              })(),
            })).filter((r) => r.sets.length),
            best = Math.max(0, ...rows.flatMap((r) => r.sets.map((s) => +s.w || 0))),
            u = rows[0] ? rows[0].u : S.unit,
            band = BN.has(n),
            sec = n == "Plank",
            cap =
              pm == "top"
                ? band
                  ? "Top band level"
                  : sec
                    ? "Best hold (sec)"
                    : `Top weight (${u})`
                : pm == "reps" || band || sec
                  ? sec
                    ? "Total seconds"
                    : "Total reps"
                  : `Volume (${u})`;
          return `<h3 data-s="u22">${n}</h3>${best ? `<div class="small muted">${band ? `${LADN[n] === KBL ? "Heaviest kettlebell" : "Strongest band"}: ${LADN[n][best - 1] || ""}` : `Best weight: ${best} ${u}`}</div>` : ""}${benchmarkByExercise[n] || ""}<div class="small muted" data-s="u23">${cap} per session</div>${chart(rows, n)}<table class="table"><thead><tr><th>Date</th><th>Sets (weight × reps)</th></tr></thead><tbody>${rows
            .slice(0, 8)
            .map(
              (r) =>
                `<tr><td>${r.date}</td><td>${r.sets.map((s) => fmt(s, n)).join(" · ")}</td></tr>`,
            )
            .join("")}</tbody></table>`;
        })
        .join("") ||
    '<div class="empty">Log a few sessions to see your exercise history here.</div>';
}
function renderBenchmarks() {
  const names = [...new Set([...P.A, ...P.B].map((p) => p[0]).concat(H.flatMap((h) => h.exercises.map((e) => e.name))))];
  const html = names.map((name) => {
    const entry = [...H].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).find((h) => { const e = h.exercises.find((x) => x.name == name); return e && e.sets.length; }),
      ex = entry && entry.exercises.find((x) => x.name == name),
      sets = entry && cvs(entry, ex),
      validSets = sets && sets.filter((s) => +s.r > 0),
      isPlank = name == "Plank",
      isLadder = BN.has(name),
      metric = isPlank ? "sec" : isLadder ? "reps" : "weight",
      label = metric == "weight" ? `1RM (${S.unit})` : metric,
      current = validSets && validSets.length ? metric == "weight" ? Math.max(0, ...validSets.map((s) => (+s.w || 0) * (1 + (+s.r || 0) / 30))) : Math.max(0, ...validSets.map((s) => +s.r || 0)) : null,
      data = SL && SL.exercises && SL.exercises[name],
      sourceUnit = data && (data.unit || SL.unit),
      factor = data && data.metric == "weight" && sourceUnit == "lb" && S.unit == "kg" ? 1 / 2.20462 : data && data.metric == "weight" && sourceUnit == "kg" && S.unit == "lb" ? 2.20462 : 1,
      ageTarget = data && data.metric == metric ? standardAt(name, "age") : null,
      bodyTarget = data && data.metric == metric ? standardAt(name, "bodyweight") : null,
      standardLabel = LEVELS[+R.level],
      scaleMax = Math.max(1, current || 0, ageTarget == null ? 0 : ageTarget * factor, bodyTarget == null ? 0 : bodyTarget * factor) * 1.1,
      scalePos = (value) => `${Math.max(0, Math.min(100, value / scaleMax * 100))}%`,
      graph = data && data.metric == metric && current != null && (ageTarget != null || bodyTarget != null)
        ? `<div class="benchmark-graph" role="img" aria-label="Current ${Math.round(current * 10) / 10} ${label}; age standard ${ageTarget == null ? "unavailable" : `${Math.round(ageTarget * factor * 10) / 10} ${label}`}; bodyweight standard ${bodyTarget == null ? "unavailable" : `${Math.round(bodyTarget * factor * 10) / 10} ${label}`}" aria-hidden="false"><div class="benchmark-track" aria-hidden="true"><div class="benchmark-fill" style="width:${scalePos(current)}"></div><span class="benchmark-current-marker" style="left:${scalePos(current)}"></span>${ageTarget == null ? "" : `<span class="benchmark-marker benchmark-age-marker" style="left:${scalePos(ageTarget * factor)}"></span>`}${bodyTarget == null ? "" : `<span class="benchmark-marker benchmark-body-marker" style="left:${scalePos(bodyTarget * factor)}"></span>`}</div><div class="benchmark-legend"><span><i class="legend-current"></i>Current ${Math.round(current * 10) / 10} ${label}</span>${ageTarget == null ? "" : `<span><i class="legend-age"></i>Age ${Math.round(ageTarget * factor * 10) / 10} ${label}</span>`}${bodyTarget == null ? "" : `<span><i class="legend-body"></i>Bodyweight ${Math.round(bodyTarget * factor * 10) / 10} ${label}</span>`}</div></div>`
        : "",
      standardText = data && data.metric == metric
        ? `<div class="small benchmark-standards">${standardLabel}<br>${ageTarget == null ? "Set age" : `Age ${R.age}: <b>${Math.round(ageTarget * factor * 10) / 10} ${label}</b> · ${current == null ? "log a set" : `<b>${Math.round((current - ageTarget * factor) * 10) / 10} ${label}</b> ${current >= ageTarget * factor ? "above" : "below"}`}`}<br>${bodyTarget == null ? "Set body weight within the chart range" : `Body weight ${R.bodyWeight} ${R.unit}: <b>${Math.round(bodyTarget * factor * 10) / 10} ${label}</b> · ${current == null ? "log a set" : `<b>${Math.round((current - bodyTarget * factor) * 10) / 10} ${label}</b> ${current >= bodyTarget * factor ? "above" : "below"}`}`}${graph}</div>`
        : "",
      target = R.targets[name],
      targetValue = target ? +target.value * (metric == "weight" && target.unit != S.unit ? target.unit == "kg" ? 2.20462 : 1 / 2.20462 : 1) : "",
      difference = current != null && targetValue !== "" ? current - targetValue : null,
      source = STANDARD_LINKS[name],
      diffText = difference == null ? current == null ? "Log a set to compare." : "Add a reference value to compare." : `${Math.round(Math.abs(difference) * 10) / 10} ${label} ${difference >= 0 ? "above" : "below"} reference`;
    return [name, `<div class="exercise-standard small muted">${standardText || `<div>${escapeHtml(diffText)}</div>`}${!data ? `<label class="benchmark-input">Personal benchmark (${label})<input type="number" min="0" step="0.1" data-reference="${escapeHtml(name)}" value="${target ? Math.round(targetValue * 10) / 10 : ""}" placeholder="Enter manually"></label>` : ""}</div>`];
  });
  return Object.fromEntries(html);
}
$("exerciseProgress").onclick = (e) => {
  const b = e.target.closest("[data-m]");
  if (b) {
    pm = b.dataset.m;
    renderProgress();
  }
};
$("exerciseProgress").onchange = (e) => {
  const input = e.target.closest("[data-reference]");
  if (!input) return;
  const name = input.dataset.reference,
    metric = name == "Plank" ? "sec" : BN.has(name) ? "reps" : "weight";
  if (input.value === "") delete R.targets[name];
  else R.targets[name] = { value: +input.value, unit: metric == "weight" ? S.unit : metric };
  sv("sl2_ref", R);
  renderProgress();
};
function renderProgram() {
  $("standardSex").value = R.sex;
  $("standardAge").value = R.age;
  $("standardWeight").value = R.bodyWeight;
  $("standardUnit").value = R.unit;
  $("standardLevel").value = String(R.level);
  for (const t of ["A", "B"])
    $("program" + t).innerHTML = P[t]
      .map(
        (p) =>
          `<div class="exercise"><div class="exhead">${fig(p[0])}<div><b>${p[0]}</b><div class="target">3 sets · ${tg(p)}</div><div class="target">Rest ${p[4] >= 150 ? "2–3 min" : "60–120 sec"}</div></div></div></div>`,
      )
      .join("");
  for (const t of ["A", "B"]) {
    const cards = $("program" + t).querySelectorAll(".exercise");
    P[t].forEach((p, i) => {
      const box = cards[i].querySelector(".exhead > div:not(.figs)"),
        link = document.createElement("a"),
        line = document.createElement("div");
      link.href = standardUrl(p[0]);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Open StrengthLevel reference ↗";
      line.className = "target";
      line.append(link, document.createTextNode(" · " + STANDARD_LINKS[p[0]][1]));
      box.append(line);
      const standard = document.createElement("div");
      standard.className = "target standard-target";
      standard.innerHTML = standardSummary(p[0]);
      box.append(standard);
    });
  }
}
$("standardSex").onchange = (e) => { R.sex = e.target.value; sv("sl2_ref", R); renderProgress(); renderProgram(); };
$("standardAge").onchange = (e) => { R.age = e.target.value; sv("sl2_ref", R); renderProgress(); renderProgram(); };
$("standardWeight").onchange = (e) => { R.bodyWeight = e.target.value; sv("sl2_ref", R); renderProgress(); renderProgram(); };
$("standardLevel").onchange = (e) => { R.level = +e.target.value; sv("sl2_ref", R); renderProgress(); renderProgram(); };
$("standardUnit").onchange = (e) => {
  const next = e.target.value;
  if (R.bodyWeight !== "" && R.unit != next) R.bodyWeight = String(Math.round(+R.bodyWeight * (R.unit == "kg" ? 2.20462 : 1 / 2.20462) * 10) / 10);
  R.unit = next;
  sv("sl2_ref", R);
  renderProgress();
  renderProgram();
};

const dmsg = (t) => {
  $("dataMsg").textContent = t;
  setTimeout(() => ($("dataMsg").textContent = ""), 4000);
};
async function exportData() {
  const data = JSON.stringify(
      {
        app: "strength-log",
        version: 2,
        exported: new Date().toISOString(),
        settings: S,
        referenceProfile: R,
        history: H,
      },
      null,
      2,
    ),
    name = `strength-log-${TODAY}.json`;
  try {
    const d = window.claude && (await window.claude.use("downloads"));
    if (d) {
      await d.save({ filename: name, data });
      dmsg("Export ready ✓");
      return;
    }
  } catch (e) {
    if (e && e.code == "declined") return;
  }
  try {
    const f = new File([data], name, { type: "application/json" });
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      await navigator.share({ files: [f] });
      dmsg("Export ready ✓");
      return;
    }
  } catch (e) {
    if (e && e.name == "AbortError") return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  dmsg("Export ready ✓");
}
$("exportBtn").onclick = exportData;
$("importBtn").onclick = () => $("importFile").click();
$("importFile").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (
      !j ||
      !Array.isArray(j.history) ||
      !j.history.every(validWorkout) ||
      (j.settings != null && !validSettings(j.settings)) ||
      (j.referenceProfile != null && !validReferenceProfile(j.referenceProfile))
    ) throw 0;
    const ids = new Set(H.map((h) => h.id)),
      add = j.history.filter((h) => {
        if (ids.has(h.id)) return false;
        ids.add(h.id);
        return true;
      });
    if (!confirm(`Add ${add.length} new workout(s) from this file? Existing entries are kept.`))
      return;
    H = [...H, ...add].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    sv("sl2_hist", H);
    if (j.settings && H.length == add.length) {
      S = { ...S, ...j.settings };
      sv("sl2_set", S);
    }
    if (j.referenceProfile) {
      R = j.referenceProfile;
      sv("sl2_ref", R);
    }
    renderAll();
    dmsg(`Imported ${add.length} workout(s) ✓`);
  } catch (err) {
    dmsg("That file isn’t a valid Strength Log export.");
  }
};
let lbK = null;
function lb(k, n) {
  lbK = k;
  $("lbT").textContent = k;
  $("lbI").src = PH[k][n];
  $("lbI").alt = k + ": " + (n ? "end" : "start") + " position";
  document
    .querySelectorAll("#lb [data-n]")
    .forEach((b) => b.classList.toggle("on", +b.dataset.n == n));
  $("lb").classList.remove("hidden");
}
document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.matches(".figs img")) lb(t.dataset.k, +t.dataset.n);
  else if (t.closest("#lb [data-n]")) lb(lbK, +t.closest("[data-n]").dataset.n);
  else if (
    ($("lb") && !$("lb").classList.contains("hidden") && t.id != "lbI" && !t.closest("#lb .seg")) ||
    t.id == "lbX"
  )
    $("lb").classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") $("lb").classList.add("hidden");
});
const go = (t) => {
  document
    .querySelectorAll(".tab")
    .forEach((x) => x.classList.toggle("active", x.dataset.tab == t));
  ["workout", "calendar", "history", "progress", "program"].forEach((id) =>
    $(id).classList.toggle("hidden", id != t),
  );
};
document.querySelectorAll(".tab").forEach((b) => (b.onclick = () => go(b.dataset.tab)));
function renderAll() {
  renderEx();
  renderCal();
  renderHistory();
  renderProgress();
  renderProgram();
}
newForm(nextType(), TODAY);
renderAll();
fetch("./strengthlevel.local.json", { cache: "no-store" })
  .then((response) => response.ok ? response.json() : Promise.reject())
  .then((data) => {
    if (!data || !data.exercises || !data.levels) {
      SLLoaded = true;
      renderProgress();
      renderProgram();
      return;
    }
    Object.values(data.exercises).forEach((exercise) => {
      ["male", "female"].forEach((sex) => {
        if (!exercise[sex]) return;
        ["age", "bodyweight"].forEach((axis) => {
          if (typeof exercise[sex][axis] == "string")
            exercise[sex][axis] = exercise[sex][axis].split(";").map((row) => row.split(",").map(Number));
        });
      });
    });
    SL = data;
    SLLoaded = true;
    renderProgress();
    renderProgram();
  })
  .catch(() => {
    SLLoaded = true;
    renderProgress();
    renderProgram();
  });

if ("serviceWorker" in navigator && location.protocol.indexOf("http") == 0)
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
