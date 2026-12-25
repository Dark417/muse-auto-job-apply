// Every INTERVAL minutes, allows every pending approval in muse.ai tabs
// ("always allow for this website" when the card offers it).
//
// 1.8.0 background keeper: the plugin no longer depends on the user sitting
// on the muse.ai interface. It keeps its own pinned background muse.ai
// tab (created inactive, never steals focus, marked non-discardable so
// Chrome Memory Saver cannot freeze it), reloads that keeper tab when it
// goes stale so fresh approval cards render, opens the Approvals panel in
// the page when it is closed, and runs a pass immediately on wake/unlock.
// It still cannot run while the computer itself is asleep — nothing can —
// but on wake it clears the backlog by itself, no tab switch needed.

const INTERVAL_MIN = 0.5;
const CLICK_DELAY_MIN_MS = 500;
const CLICK_DELAY_MAX_MS = 1000;
const MAX_CLICKS_PER_PASS = 30;
const MUSE_URLS = ["https://muse.ai/*"];
const MUSE_HOME = "https://muse.ai/";
const KEEPER_RELOAD_MIN = 5; // reload the background keeper tab this often
const LOG_LIMIT = 200;

// Runs every time the service worker starts; only creates what is missing.
setup();

async function setup() {
  const { enabled } = await chrome.storage.local.get("enabled");
  if (enabled === undefined) await chrome.storage.local.set({ enabled: true });
  if (!(await chrome.alarms.get("pass"))) {
    await chrome.alarms.create("pass", { periodInMinutes: INTERVAL_MIN, delayInMinutes: 0.1 });
  }
}

chrome.runtime.onInstalled.addListener(() => { setup().then(pass); });
chrome.runtime.onStartup.addListener(() => { setup().then(pass); });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== "pass") return;
  const { enabled } = await chrome.storage.local.get("enabled");
  if (enabled) await pass();
});

// Wake / unlock: clear whatever piled up while the machine slept, at once,
// without waiting for the user to switch to the muse.ai interface.
if (chrome.idle && chrome.idle.onStateChanged) {
  chrome.idle.setDetectionInterval(60);
  chrome.idle.onStateChanged.addListener(async (state) => {
    if (state !== "active") return;
    const { enabled } = await chrome.storage.local.get("enabled");
    if (enabled) await pass();
  });
}

// A muse.ai tab finishing loading may be showing fresh cards.
chrome.tabs.onUpdated.addListener(async (_tabId, info, tab) => {
  if (info.status !== "complete" || !tab.url || !tab.url.startsWith("https://muse.ai/")) return;
  const { enabled } = await chrome.storage.local.get("enabled");
  if (enabled) await pass();
});

chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg === "runNow") { pass().then(reply); return true; }
});

// Make sure a background keeper tab exists and no muse.ai tab can be
// discarded/frozen by Memory Saver. Returns the tab list to scan.
async function ensureKeeperTab() {
  let tabs = await chrome.tabs.query({ url: MUSE_URLS });
  const { keeperTabId } = await chrome.storage.local.get("keeperTabId");
  let keeper = tabs.find((t) => t.id === keeperTabId);
  if (!keeper) {
    keeper = await chrome.tabs.create({ url: MUSE_HOME, active: false, pinned: true });
    await chrome.storage.local.set({ keeperTabId: keeper.id, keeperReloadedAt: Date.now() });
    await log("Keeper tab created in background (pinned, inactive)");
    tabs = await chrome.tabs.query({ url: MUSE_URLS });
  }
  for (const tab of tabs) {
    try { await chrome.tabs.update(tab.id, { autoDiscardable: false }); } catch (e) { /* older Chrome */ }
  }
  // Reload a discarded keeper, and refresh a stale inactive keeper so new
  // approval cards render instead of waiting for the user to focus the tab.
  // Only the plugin's own keeper tab is ever reloaded — never a user tab,
  // and never while it is the active tab the user is looking at.
  const { keeperReloadedAt = 0 } = await chrome.storage.local.get("keeperReloadedAt");
  const stale = Date.now() - keeperReloadedAt > KEEPER_RELOAD_MIN * 60 * 1000;
  if (keeper && !keeper.active && (keeper.discarded || stale)) {
    try {
      await chrome.tabs.reload(keeper.id);
      await chrome.storage.local.set({ keeperReloadedAt: Date.now() });
      await log(keeper.discarded ? "Keeper tab was discarded, reloaded" : "Keeper tab refreshed in background");
    } catch (e) { await log(`Keeper reload error: ${e.message}`); }
  }
  return tabs;
}

let passing = false;
async function pass() {
  if (passing) return;
  passing = true;
  try { await passInner(); } finally { passing = false; }
}

async function passInner() {
  const tabs = await ensureKeeperTab();
  if (tabs.length === 0) return log("No muse.ai tab open");
  let total = 0;
  for (const tab of tabs) {
    try {
      const [res] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: clickAllowButtons,
        args: [CLICK_DELAY_MIN_MS, CLICK_DELAY_MAX_MS, MAX_CLICKS_PER_PASS],
      });
      const { pressed = [], diag } = res.result || {};
      for (const title of pressed) await log(`Allow pressed: ${title}`);
      total += pressed.length;
      if (!pressed.length) await log(`Pass: nothing to approve (${diag})`);
    } catch (e) {
      await log(`Tab ${tab.id} error: ${e.message}`);
    }
  }
  await chrome.action.setBadgeText({ text: total ? String(total) : "" });
}

async function log(line) {
  const { logs = [] } = await chrome.storage.local.get("logs");
  logs.unshift(`${new Date().toLocaleString()}  ${line}`);
  await chrome.storage.local.set({ logs: logs.slice(0, LOG_LIMIT) });
}

// Runs inside the muse.ai page. Must be self-contained (no outer variables).
async function clickAllowButtons(delayMinMs, delayMaxMs, maxClicks) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const randomDelay = () => delayMinMs + Math.random() * (delayMaxMs - delayMinMs);
  const text = (el) => (el.innerText || el.textContent || "").trim();
  const label = (el) => [text(el), el.getAttribute && el.getAttribute("aria-label"), el.getAttribute && el.getAttribute("title"), el.value]
    .filter(Boolean).map((x) => String(x).replace(/\s+/g, " ").trim()).find((x) => /^allow\b/i.test(x)) || "";
  const anyLabel = (el) => [text(el), el.getAttribute && el.getAttribute("aria-label"), el.getAttribute && el.getAttribute("title"), el.value]
    .filter(Boolean).map((x) => String(x).replace(/\s+/g, " ").trim()).find(Boolean) || "";
  const allButtons = (root) =>
    [...root.querySelectorAll("button, [role=button], a, input[type=button], input[type=submit]")]
      .filter((b) => !b.disabled && b.getAttribute("aria-disabled") !== "true"
        && (b.offsetParent !== null || b.getClientRects().length > 0));
  // Site-access cards say "Allow"; upload cards in the web app say "Allow once",
  // which always comes with a dropdown holding "Always allow" (used instead).
  // Loosened 1.4.0: any short button label starting with "Allow" counts
  // ("Allow", "Allow once", "Allow computer control", ...), not just the
  // exact two wordings. Card titles vary (e.g. Computer Control), so the
  // button text is the signal, not the card heading.
  // 1.5.0: "Allow xxx" always matches — any label starting with Allow
  // ("Allow", "Allow once", "Allow for this task", "Allow computer
  // control", ...), any case, from visible text, aria-label, title, or value.
  const allowButtons = (root) =>
    [...root.querySelectorAll("button, [role=button], a, input[type=button], input[type=submit]")].filter(
      (b) => /^allow\b/i.test(label(b)) && label(b).length < 80 && !b.disabled && b.getAttribute("aria-disabled") !== "true");

  // Search only inside the "Needs review" section. Muse labels it
  // aria-label="Needs review"; if that label is missing, fall back to the
  // heading's nearest enclosing block (at most MAX_UP levels up).
  const MAX_UP = 3;
  const scopes = () => {
    const labeled = [...document.querySelectorAll('[aria-label="Needs review"]')];
    if (labeled.length) return labeled;
    const out = [];
    for (const h of document.querySelectorAll("h1,h2,h3,h4,h5,h6,[role=heading],span,div,p")) {
      if (h.children.length > 1 || text(h) !== "Needs review") continue;
      let box = h.parentElement, up = 1;
      while (box && text(box) === "Needs review") { box = box.parentElement; up++; }
      if (box && up <= MAX_UP) out.push(box);
    }
    return out;
  };
  // A real card shows an "Allow <assistant> to …" prompt between its button and the section.
  // Two-step cards (1.6.0): step 1 is a "Review…" button, step 2 is the
  // "Allow xxx" button with "Deny" second. Whatever the wording, the first
  // button on the card is Review/Allow and the second is Deny — click the
  // first button. The loop repeats, so Review is clicked, then Allow.
  const findNext = () => {
    const titleFor = (btn) => {
      for (let el = btn.parentElement, up = 0; el && up < 6; el = el.parentElement, up++) {
        const line = text(el).split("\n").map((x) => x.trim())
          .find((x) => /^(Allow .+ to |Computer [Cc]ontrol|Needs approval|Needs review)/.test(x));
        if (line) return line;
      }
      return anyLabel(btn);
    };
    // Priority (1.7.0): Always first — it is not always the first button.
    // Any visible button whose label mentions Always wins over Allow xxx.
    for (const btn of allButtons(document)) {
      if (/\balways\b/i.test(anyLabel(btn)) && anyLabel(btn).length < 80) {
        return { btn, title: titleFor(btn), step: "always" };
      }
    }
    // Then any visible Allow xxx button. If it has a dropdown toggle, the
    // loop opens the dropdown and picks Always inside it before Allow.
    for (const btn of allowButtons(document)) {
      if (btn.offsetParent !== null || btn.getClientRects().length > 0) {
        return { btn, title: titleFor(btn), step: "allow" };
      }
    }
    // Step 1: any visible Review xxx button opens the card.
    for (const btn of allButtons(document)) {
      if (/^review\b/i.test(anyLabel(btn)) && anyLabel(btn).length < 80) {
        return { btn, title: titleFor(btn), step: "review" };
      }
    }
    // Fallback, wording unknown: inside an approval card (Needs review /
    // Needs approval, with a Deny button), click the FIRST button that is
    // not Deny/Cancel/Close. First = Review or Allow, second = Deny.
    const skip = /^(deny|cancel|close|dismiss|show details|hide details)\b/i;
    const containers = [...document.querySelectorAll("section, aside, dialog, [role=dialog], [aria-label], div")]
      .filter((el) => /Needs (review|approval)/.test(text(el)))
      .filter((el) => allButtons(el).some((b) => /^deny\b/i.test(anyLabel(b))))
      .sort((a, b) => text(a).length - text(b).length);
    for (const box of containers.slice(0, 5)) {
      const btn = allButtons(box).find((b) => !skip.test(anyLabel(b)) && anyLabel(b).length < 80);
      if (btn) return { btn, title: titleFor(btn), step: "first" };
    }
    for (const scope of scopes()) {
      const btn = allButtons(scope).find((b) => !skip.test(anyLabel(b)) && anyLabel(b).length < 80);
      if (btn) return { btn, title: titleFor(btn), step: "first" };
    }
    return null;
  };

  // A real press: menus that open on pointerdown (e.g. Radix) ignore a bare click().
  const press = (el) => {
    const o = { bubbles: true, cancelable: true, view: window, button: 0, pointerType: "mouse", isPrimary: true };
    el.dispatchEvent(new PointerEvent("pointerdown", o));
    el.dispatchEvent(new MouseEvent("mousedown", o));
    el.dispatchEvent(new PointerEvent("pointerup", o));
    el.dispatchEvent(new MouseEvent("mouseup", o));
    el.click();
  };
  const visible = (el) => el.offsetParent !== null || el.getClientRects().length > 0;

  // The dropdown toggle that sits next to an "Allow once" button.
  const findToggle = (btn) => {
    for (let el = btn.parentElement, up = 0; el && up < 4; el = el.parentElement, up++) {
      const t = el.querySelector('[data-pel-click="chat_inline_approval_allow_options_menu_open"]') ||
        [...el.querySelectorAll("button, [role=button]")].find((b) => b !== btn && b.getAttribute("aria-haspopup"));
      if (t) return t;
    }
    return null;
  };

  // "Allow once" means there's a dropdown: open it and click "Always allow".
  // Returns the option's text, or null (menu closed again) if it can't be found.
  const allowAlways = async (btn) => {
    const toggle = findToggle(btn);
    if (!toggle) return null;
    const before = new Set(document.querySelectorAll("*"));  // menu items are new elements
    press(toggle);
    let option = null;
    for (let waited = 0; waited < 3000 && !option; waited += 200) {
      await sleep(200);
      const items = [...document.querySelectorAll('[role^=menuitem], [role=option], button, li, a, div, span')]
        .filter((el) => !before.has(el) && visible(el))
        .filter((el) => { const s = text(el); return s.length < 80 && !s.includes("\n") && /always/i.test(s); });
      // Prefer an item that starts with "Always allow"; take the innermost element, not its wrapper.
      const best = items.filter((el) => /^always allow/i.test(text(el)));
      const pool = best.length ? best : items;
      option = pool.find((el) => !pool.some((o) => o !== el && el.contains(o))) || null;
    }
    if (!option) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await sleep(300);
      return null;
    }
    const label = text(option);
    press(option.closest('[role^=menuitem], [role=option], button, li, a') || option);
    return label;
  };

  // 1.8.0: if the Approvals panel is closed, the cards are not in the DOM
  // and nothing can be clicked — that is why a background tab used to sit
  // idle until the user switched to it. Open the panel ourselves: click a
  // button labelled Approvals / Needs review (the shield tab), then rescan.
  if (!scopes().length && !allowButtons(document).length) {
    const opener = allButtons(document).find((b) =>
      /^(approvals|needs review|needs approval)\b/i.test(anyLabel(b)) && anyLabel(b).length < 80);
    if (opener) { press(opener); await sleep(1500); }
  }

  const pressed = [];
  let last = null;
  while (pressed.length < maxClicks) {
    const next = findNext();
    if (!next || next.btn === last) break;  // nothing left, or the click didn't take
    let how = null;
    if (next.step === "allow" && findToggle(next.btn)) {
      // Dropdown next to Allow may hold Always — Always is top priority.
      how = await allowAlways(next.btn);
      if (!how) { press(next.btn); how = `${anyLabel(next.btn)} (no Always in dropdown)`; }
    } else {
      press(next.btn);
      how = anyLabel(next.btn);
    }
    pressed.push(`${next.title} [${how}]`);
    last = next.btn;
    await sleep(next.step === "allow" || next.step === "always" ? randomDelay() : 1500);
  }
  const diag = `tab ${document.visibilityState}, sections ${scopes().length}, ` +
    `Allow buttons on page ${allowButtons(document).length}`;
  return { pressed, diag };
}
