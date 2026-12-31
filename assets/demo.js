// The example on the first page: the app's conversation screen, with answers that are written
// here. Nothing that is touched leaves the page.
(() => {
  const demo = document.getElementById("demo");
  if (!demo) return;
  const log = demo.querySelector(".log"), picks = document.querySelector(".picks-row"), again = demo.querySelector(".again");
  const sheet = demo.querySelector(".sheet"), live = demo.querySelector(".live"), typed = demo.querySelector(".typed");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const tomorrow = () => {
    const day = new Date();
    day.setDate(day.getDate() + 1);
    return day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  // Under an answer, as in the app: when it was written and by which model. The time is the one
  // on the phone's clock above it. The app has its copy button beside it; here it is only drawn.
  const signature = () => {
    const row = make("p", "sig");
    row.append(make("span", "", new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " at 9:41\u00a0AM · Qwen3.5\u00a04B"), icon("copy"));
    return row;
  };

  const greeting = [
    "func greet(_ name: String) -> String {",
    "    return \"Hello, \\(name)!\"",
    "}",
  ].join("\n");

  // A question of two lines is broken where the app breaks it, so that its bubble is as wide as its
  // longer line.
  const examples = {
    lunch: {
      ask: "Add lunch with Minji tomorrow \nat noon",
      busy: "Looking at the calendar",
      did: () => ["calendar-plus", "Event added", "Lunch with Minji · " + tomorrow() + " at 12:00\u00a0PM", true],
      say: "Lunch with Minji is on your calendar for tomorrow at noon.",
    },
    code: {
      ask: "Write a Swift function that \ngreets someone",
      say: "Here is a function that greets someone:",
      code: greeting,
    },
    open: {
      ask: "Open noni’s website",
      asksFirst: true,
      did: () => ["globe", "Opened", "noni.farm"],
      say: "noni.farm is open. You were already there.",
      no: "All right, I left it closed.",
    },
    peanuts: {
      ask: "Remember that I’m allergic \nto peanuts",
      busy: "Writing it down",
      did: () => ["brain", "Remembered", "The user is allergic to peanuts", true],
      say: "I’ll remember that you’re allergic to peanuts.",
    },
  };

  // Every start of an example has its number: what an earlier one was still going to do is left.
  let run = 0;
  class Left extends Error {}

  const make = (tag, name, text) => {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (text) element.textContent = text;
    return element;
  };
  const icon = (name) => {
    const space = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(space, "svg"), use = document.createElementNS(space, "use");
    svg.setAttribute("class", "ic");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#" + name);
    svg.append(use);
    return svg;
  };

  /** Changes the conversation. What was there glides to its new place. */
  const change = (work) => {
    const rows = [...log.children], tops = rows.map((row) => row.getBoundingClientRect().top);
    work();
    log.scrollTop = log.scrollHeight;
    if (still.matches) return;
    for (const row of rows) row.gliding?.cancel();
    rows.forEach((row, index) => {
      if (!row.isConnected) return;
      const by = tops[index] - row.getBoundingClientRect().top;
      if (Math.abs(by) < 1) return;
      row.gliding = row.animate([{ transform: `translateY(${by}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2, .8, .2, 1)" });
    });
  };
  const add = (element, instead) => {
    element.classList.add("arrive");
    change(() => instead?.isConnected ? instead.replaceWith(element) : log.append(element));
    return element;
  };

  const askRow = (ask) => {
    const row = make("p", "me"), lines = ask.split("\n");
    row.append(lines[0], ...lines.slice(1).flatMap((line) => [make("br"), line]));
    row.classList.toggle("two", lines.length > 1);
    return row;
  };

  const busyRow = (text) => {
    const row = make("p", "busy");
    row.append(icon("audio-lines"), make("span", "", text));
    return row;
  };

  const didRow = ([name, title, detail, canUndo]) => {
    const row = make("div", "did"), disc = make("span", "disc"), text = make("p");
    disc.append(icon(name));
    text.append(make("b", "", title), make("span", "", detail));
    row.append(disc, text);
    if (canUndo) {
      const undo = make("button", "", "Undo");
      undo.type = "button";
      undo.addEventListener("click", () => {
        const undone = make("em", "", "Undone");
        undone.tabIndex = -1;
        change(() => undo.replaceWith(undone));
        undone.focus({ preventScroll: true, focusVisible: false });
        live.textContent = "Undone";
      });
      row.append(undo);
      // Its second line does not fit beside the button: the row has corners. Without, it is a capsule.
      row.classList.add("two");
    }
    return row;
  };

  const codeRow = (code) => {
    const block = make("div", "block"), top = make("div", "block-top"), copy = make("button"), label = make("span", "", "Copy");
    let back;
    copy.type = "button";
    copy.append(icon("copy"), label);
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(code); } catch { return; }
      copy.firstChild.replaceWith(icon("check"));
      label.textContent = live.textContent = "Copied";
      clearTimeout(back);
      back = setTimeout(() => {
        copy.firstChild.replaceWith(icon("copy"));
        label.textContent = "Copy";
      }, 1600);
    });
    top.append(make("span", "", "swift"), copy);
    block.append(top, make("pre", "", code));
    return block;
  };

  /** Asks as the app does. True if the visitor lets noni go on. Behind it nothing can be reached, and a
      ring round the button is only for who came with the keyboard. */
  let putAway = () => {};
  const permission = (focuses, byKeyboard) => new Promise((answer) => {
    const go = sheet.querySelector(".go"), cancel = sheet.querySelector(".cancel");
    const behind = [...sheet.parentElement.children].filter((part) => part !== sheet && part !== live);
    const focus = (button) => { if (focuses) button.focus({ preventScroll: true, focusVisible: byKeyboard }); };
    const close = (allowed) => {
      putAway(allowed);
      focus(picks.querySelector("[data-play=open]"));
    };
    putAway = (allowed = false) => {
      sheet.hidden = true;
      for (const part of behind) part.inert = false;
      go.onclick = cancel.onclick = sheet.onkeydown = null;
      putAway = () => {};
      answer(allowed);
    };
    sheet.hidden = false;
    for (const part of behind) part.inert = true;
    focus(go);
    go.onclick = () => close(true);
    cancel.onclick = () => close(false);
    sheet.onkeydown = (event) => { if (event.key === "Escape") close(false); };
  });

  /** `asked`: a visitor started it. What starts by itself is not read out and takes no focus. */
  const play = async (name, { asked = true, byKeyboard = false } = {}) => {
    const mine = ++run, example = examples[name];
    const tell = (text) => { if (asked) live.textContent = text; };
    const wait = async (time) => {
      if (!still.matches) await new Promise((done) => setTimeout(done, time));
      if (mine !== run) throw new Left();
    };
    const write = async (text, instead) => {
      const line = add(make("p", "it"), instead);
      line.setAttribute("aria-hidden", "true");
      try {
        for (const word of text.match(/\S+\s*/g)) {
          change(() => { line.textContent += word; });
          await wait(45);
        }
      } finally {
        // Also when another example was started: no answer is left half written.
        line.textContent = text;
        line.removeAttribute("aria-hidden");
      }
    };
    let busy;
    putAway();
    live.textContent = typed.textContent = "";
    demo.classList.remove("running");
    try {
      if (!still.matches) {
        for (const letter of example.ask.replace("\n", "")) {
          typed.textContent += letter;
          log.scrollTop = log.scrollHeight;
          await wait(24);
        }
        await wait(320);
      }
      typed.textContent = "";
      demo.classList.add("running");
      add(askRow(example.ask));
      await wait(420);
      busy = add(busyRow("Thinking"));
      await wait(900);
      if (example.asksFirst) {
        const allowed = await permission(asked, byKeyboard);
        await wait(280);
        if (!allowed) {
          await write(example.no, busy);
          add(signature());
          tell(example.no);
          return;
        }
      }
      if (example.busy) {
        busy.lastChild.textContent = example.busy;
        await wait(800);
      }
      if (example.did) {
        const did = example.did();
        add(didRow(did), busy);
        await wait(420);
        await write(example.say);
        add(signature());
        tell(did[1] + ". " + example.say);
      } else {
        await write(example.say, busy);
        if (example.code) add(codeRow(example.code));
        add(signature());
        tell(example.say);
      }
    } catch (error) {
      if (!(error instanceof Left)) throw error;
      if (busy?.isConnected) change(() => busy.remove());
    } finally {
      if (mine === run) demo.classList.remove("running");
    }
  };

  const clear = () => {
    run += 1;
    putAway();
    log.replaceChildren();
    live.textContent = typed.textContent = "";
    demo.classList.remove("running");
  };

  demo.classList.add("on");
  picks.hidden = again.disabled = false;
  picks.addEventListener("click", (event) => {
    const name = event.target.closest("[data-play]")?.dataset.play;
    if (name) play(name, { byKeyboard: event.detail === 0 });
  });
  again.addEventListener("click", () => {
    clear();
    play("lunch");
  });

  // Once, when it comes into view: what is on the page without scripts is played out. Where
  // nothing moves it stays, with the line under its answer.
  if (still.matches) {
    log.append(signature());
    return;
  }
  clear();
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen.disconnect();
    if (run === 1) play("lunch", { asked: false });
  }, { threshold: 0.35 });
  seen.observe(demo);
})();
