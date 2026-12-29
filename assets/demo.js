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
  // on the phone's clock above it.
  const signature = () => make("p", "sig", new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) + " at 9:41 AM · Qwen3.5 4B");

  const greeting = [
    "func greet(_ name: String) -> String {",
    "    return \"Hello, \\(name)!\"",
    "}",
  ].join("\n");

  const examples = {
    lunch: {
      ask: "Add lunch with Minji tomorrow at noon",
      busy: "Looking at the calendar",
      did: () => ["calendar-plus", "Event added", tomorrow() + " at 12:00 PM · Lunch with Minji", true],
      say: "Lunch with Minji is on your calendar for tomorrow at noon.",
    },
    code: {
      ask: "Write a Swift function that greets someone",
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
      ask: "Remember that I’m allergic to peanuts",
      busy: "Writing it down",
      did: () => ["brain", "Remembered", "The user is allergic to peanuts"],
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
  const add = (element) => {
    element.classList.add("arrive");
    log.append(element);
    log.scrollTop = log.scrollHeight;
    return element;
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
        undo.replaceWith(make("em", "", "Undone"));
        live.textContent = "Undone";
      });
      row.append(undo);
    }
    return row;
  };

  const codeRow = (code) => {
    const block = make("div", "block"), top = make("div", "block-top"), copy = make("button"), label = make("span", "", "Copy");
    copy.type = "button";
    copy.append(icon("copy"), label);
    copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(code); } catch { return; }
      copy.firstChild.replaceWith(icon("check"));
      label.textContent = "Copied";
      setTimeout(() => {
        copy.firstChild.replaceWith(icon("copy"));
        label.textContent = "Copy";
      }, 1600);
    });
    top.append(make("span", "", "swift"), copy);
    block.append(top, make("pre", "", code));
    return block;
  };

  /** Asks as the app does. True if the visitor lets noni go on. */
  const permission = (focuses) => new Promise((answer) => {
    sheet.hidden = false;
    const go = sheet.querySelector(".go"), cancel = sheet.querySelector(".cancel");
    if (focuses) go.focus({ preventScroll: true });
    const close = (allowed) => {
      sheet.hidden = true;
      go.onclick = cancel.onclick = sheet.onkeydown = null;
      if (focuses) picks.querySelector("[data-play=open]").focus({ preventScroll: true });
      answer(allowed);
    };
    go.onclick = () => close(true);
    cancel.onclick = () => close(false);
    sheet.onkeydown = (event) => { if (event.key === "Escape") close(false); };
  });

  const play = async (name, { focuses = true } = {}) => {
    const mine = ++run, example = examples[name];
    const wait = async (time) => {
      if (!still.matches) await new Promise((done) => setTimeout(done, time));
      if (mine !== run) throw new Left();
    };
    const write = async (text) => {
      const line = add(make("p", "it"));
      line.setAttribute("aria-hidden", "true");
      for (const word of text.split(/(?<= )/)) {
        line.textContent += word;
        log.scrollTop = log.scrollHeight;
        await wait(45);
      }
      line.removeAttribute("aria-hidden");
    };
    let busy;
    typed.textContent = "";
    demo.classList.remove("running");
    try {
      if (!still.matches) {
        for (const letter of example.ask) {
          typed.textContent += letter;
          await wait(24);
        }
        await wait(320);
      }
      typed.textContent = "";
      demo.classList.add("running");
      add(make("p", "me", example.ask));
      await wait(420);
      busy = add(busyRow("Thinking"));
      await wait(900);
      if (example.asksFirst) {
        const allowed = await permission(focuses);
        await wait(280);
        if (!allowed) {
          busy.remove();
          await write(example.no);
          add(signature());
          live.textContent = example.no;
          return;
        }
      }
      if (example.busy) {
        busy.lastChild.textContent = example.busy;
        await wait(800);
      }
      busy.remove();
      if (example.did) {
        const did = example.did();
        add(didRow(did));
        await wait(420);
        await write(example.say);
        add(signature());
        live.textContent = did[1] + ". " + example.say;
      } else {
        await write(example.say);
        if (example.code) add(codeRow(example.code));
        add(signature());
        live.textContent = example.say;
      }
    } catch (error) {
      if (!(error instanceof Left)) throw error;
      busy?.remove();
    } finally {
      if (mine === run) demo.classList.remove("running");
    }
  };

  const clear = () => {
    run += 1;
    sheet.hidden = true;
    log.replaceChildren();
    live.textContent = typed.textContent = "";
    demo.classList.remove("running");
  };

  picks.hidden = again.disabled = false;
  picks.addEventListener("click", (event) => {
    const name = event.target.closest("[data-play]")?.dataset.play;
    if (name) play(name);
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
    if (run === 1) play("lunch", { focuses: false });
  }, { threshold: 0.35 });
  seen.observe(demo);
})();
