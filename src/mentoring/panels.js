import { esc, icon, rich } from "../trainer/util.js";
import stories from "./telugu.json";
import interviews from "./interviews.json";

const clips = import.meta.glob("./videos/*.mp4", {
  eager: true,
  query: "?url",
  import: "default",
});
const positions = new Map();
const time = (seconds) =>
  Math.floor(seconds / 60) +
  ":" +
  String(Math.floor(seconds % 60)).padStart(2, "0");

// The hosted build uses same-origin URLs. Vite inlines the same files in the ZIP.
export function telugu(host, lesson) {
  const { id } = lesson;
  const story = stories[id];
  host.innerHTML = `
    <article class="coach lesson-film" lang="en" dir="ltr">
      <header class="coach-top">
        <div>
          <div class="coach-label">${icon("circle-play")} Telugu explanation</div>
          <h2>${esc(story.title)} <span lang="te">తెలుగులో</span></h2>
        </div>
        <span class="coach-meta">${icon("clock")} ${time(Math.round(story.duration))} · ${story.steps.length} chapters</span>
      </header>
      <div class="screening">
        <div>
          <video controls playsinline preload="metadata" lang="te" aria-label="${esc(story.title)} తెలుగులో" aria-describedby="video-desc"></video>
          <p class="film-caption" lang="te">${esc(story.steps[0].cues[0].text)}</p>
          <div class="film-error" role="alert" hidden>Video unavailable. Read the Telugu transcript below, including the code for each chapter.</div>
          <div class="film-controls">
            <small id="video-desc">Telugu AI narration · Telugu captions</small>
            <label>Speed
              <select aria-label="Video speed">
                <option value=".75">0.75×</option>
                <option selected value="1">1×</option>
                <option value="1.25">1.25×</option>
                <option value="1.5">1.5×</option>
                <option value="2">2×</option>
              </select>
            </label>
          </div>
        </div>
        <nav class="chapters" aria-label="Video chapters">
          <h3>Chapters</h3>
          ${story.steps
            .map(
              (s, i) => `
            <button type="button" data-chapter="${i}" aria-current="${i === 0 ? "step" : "false"}">
              ${icon("circle-play")}<span>${esc(s.label)}</span><time>${time(s.start)}</time>
            </button>`,
            )
            .join("")}
        </nav>
      </div>
      <details class="transcript">
        <summary>${icon("book-open")} Telugu transcript &amp; code ${icon("chevron-down")}</summary>
        ${story.steps
          .map(
            (s, i) => `<section>
          <button type="button" data-chapter="${i}">${icon("circle-play")} ${time(s.start)} · ${esc(s.label)}</button>
          <p lang="te">${s.cues.map((c) => esc(c.text)).join(" ")}</p>
          <pre dir="ltr"><code>${esc(s.code.join("\n"))}</code></pre>
        </section>`,
          )
          .join("")}
      </details>
    </article>`;
  const video = host.querySelector("video");
  const chapters = [...host.querySelectorAll(".chapters button")];
  const speed = host.querySelector("select");
  const failure = host.querySelector(".film-error");
  const caption = host.querySelector(".film-caption");
  let activeChapter = -1;
  const updateChapter = () => {
    let active = 0;
    story.steps.forEach((step, i) => {
      if (video.currentTime + 0.01 >= step.start) active = i;
    });
    // Use the first line immediately when the user skips to a chapter.
    const cues = story.steps[active].cues;
    let line = cues[0].text;
    for (const cue of cues) {
      if (video.currentTime >= cue.start) line = cue.text;
    }
    if (caption.textContent !== line) caption.textContent = line;
    if (active !== activeChapter) {
      activeChapter = active;
      chapters.forEach((button, i) =>
        button.setAttribute("aria-current", i === active ? "step" : "false"),
      );
    }
  };
  const resume = positions.get(id);
  let seeked = false;
  video.addEventListener("loadedmetadata", () => {
    if (!seeked && resume && resume < video.duration - 0.5)
      video.currentTime = resume;
    updateChapter();
  });
  video.addEventListener("timeupdate", updateChapter);
  video.addEventListener("error", () => {
    if (!video.hasAttribute("src")) return;
    caption.hidden = true;
    failure.hidden = false;
    host.querySelector(".transcript").open = true;
  });
  speed.addEventListener(
    "change",
    () => (video.playbackRate = Number(speed.value)),
  );
  video.addEventListener("ratechange", () => {
    const value = [...speed.options].find(
      (o) => Number(o.value) === video.playbackRate,
    );
    if (value) speed.value = value.value;
  });
  host.addEventListener("click", (e) => {
    const button = e.target.closest("[data-chapter]");
    if (!button || video.error) return;
    seeked = true;
    video.currentTime = story.steps[button.dataset.chapter].start;
    updateChapter();
    video.play().catch(() => {
      if (video.isConnected && !video.error) video.focus();
    });
    if (video.getBoundingClientRect().top < 110)
      video.scrollIntoView({ block: "center" });
  });
  video.src = clips[`./videos/${id}.mp4`];
  return () => {
    positions.set(id, video.ended ? 0 : video.currentTime);
    video.pause();
    video.removeAttribute("src");
    video.load();
  };
}

const labels = [
  "Core concept",
  "Practical example",
  "Common pitfall",
  "Senior follow-up",
];
export function interview(host, lesson) {
  const items = interviews[lesson.id];
  const title = stories[lesson.id].title;
  host.innerHTML = `
    <article class="coach interview-practice" lang="en" dir="ltr">
      <header class="coach-top">
        <div>
          <div class="coach-label">${icon("message-square-text")} Interview QA</div>
          <h2>${esc(title)}</h2>
        </div>
        <div class="coach-view" role="group" aria-label="Interview practice mode">
          <button type="button" aria-pressed="true" data-mode="read">${icon("book-open")} Study</button>
          <button type="button" aria-pressed="false" data-mode="speak">${icon("mic")} Rehearse</button>
        </div>
      </header>
      <div class="question-set"></div>
    </article>`;
  const view = host.querySelector(".question-set");
  let index = 0;
  function study() {
    view.innerHTML = `
      <div class="qa-info"><span>${items.length} questions · Sample spoken answers</span>
        <button type="button" data-qa="all">Expand all</button>
      </div>
      ${items
        .map(
          ([q, a], i) => `
        <details class="qa-row" ${i === index ? "open" : ""}>
          <summary><span class="qa-number">0${i + 1}</span><span><small>${labels[i]}</small>${rich(q)}</span>${icon("chevron-down")}</summary>
          <p>${rich(a)}</p>
        </details>`,
        )
        .join("")}`;
    const toggle = view.querySelector('[data-qa="all"]');
    const rows = [...view.querySelectorAll("details")];
    const allOpen = () => rows.every((row) => row.open);
    rows.forEach((row) =>
      row.addEventListener(
        "toggle",
        () => (toggle.textContent = allOpen() ? "Collapse all" : "Expand all"),
      ),
    );
    toggle.addEventListener("click", () => {
      const open = !allOpen();
      rows.forEach((row) => (row.open = open));
    });
  }
  function rehearse(focus = false) {
    const [question, answer] = items[index];
    view.innerHTML = `
      <div class="drill">
        <div class="coach-label">${index + 1} / ${items.length} · ${labels[index]}</div>
        <h3 tabindex="-1">${rich(question)}</h3>
        <p>Answer aloud, then compare your explanation with the sample.</p>
        <details class="qa-reveal">
          <summary>${icon("eye")} <span>Reveal answer</span><span>Hide answer</span></summary>
          <p>${rich(answer)}</p>
        </details>
      </div>
      <div class="drill-controls">
        <button type="button" data-qa="prev" ${index === 0 ? "disabled" : ""}>${icon("arrow-left")} Previous</button>
        <button type="button" data-qa="next">${index === items.length - 1 ? "Start again" : "Next question"} ${icon(index === items.length - 1 ? "rotate-ccw" : "arrow-right")}</button>
      </div>`;
    if (focus) view.querySelector("h3").focus({ preventScroll: true });
  }
  host.addEventListener("click", (e) => {
    const action = e.target.closest("button")?.dataset;
    if (action?.mode) {
      host
        .querySelectorAll("[data-mode]")
        .forEach((b) =>
          b.setAttribute(
            "aria-pressed",
            String(b.dataset.mode === action.mode),
          ),
        );
      if (action.mode === "read") study();
      else rehearse();
    } else if (action?.qa === "prev" || action?.qa === "next") {
      index =
        (index + (action.qa === "prev" ? -1 : 1) + items.length) % items.length;
      rehearse(true);
      if (view.getBoundingClientRect().top < 120)
        view.scrollIntoView({ block: "center" });
    }
  });
  study();
}
