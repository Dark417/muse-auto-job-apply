# Changelog

All notable changes to the Muse Auto Allow Chrome extension are documented here, newest first.

## 1.8.0

- Background keeper: the extension keeps its own pinned, inactive muse.ai tab, so approvals clear without the user sitting on the muse.ai interface. The keeper tab is marked non-discardable (Chrome Memory Saver cannot freeze it), is reloaded in the background when discarded or stale (every 5 minutes) so fresh cards render, and is the only tab ever reloaded — user tabs are never touched or focused.
- If the Approvals panel is closed (cards not in the DOM), the pass opens it itself by clicking the Approvals / Needs review button, then rescans.
- A pass runs immediately on browser start and on wake/unlock, clearing any backlog that piled up while the computer slept. Nothing can run while the computer itself is asleep; on wake it clears by itself, no tab switch needed.
- New permissions: `tabs` (keeper tab) and `idle` (wake detection).

## 1.7.0

- Priority order: **Always** first (it is not always the first button), then **Allow xxx**, then **Review…** / the first button on the card. Deny is never clicked.
- If the Allow button has a dropdown toggle, the dropdown is opened and **Always** inside it is picked before falling back to Allow itself (previously only "Allow once" cards went through the dropdown).

## 1.6.0

- Two-step cards: step 1 "Review…" is clicked first, then step 2 "Allow xxx". The pass loop repeats, so both steps happen in one pass.
- Wording-independent fallback: inside an approval card (Needs review / Needs approval with a Deny button), the FIRST button that is not Deny/Cancel/Close gets clicked — first is Review or Allow, second is Deny.

## 1.5.0

- "Allow xxx" always matches: any button/link label starting with "Allow" (any case) counts — "Allow", "Allow once", "Allow for this task", "Allow computer control", etc. — read from visible text, `aria-label`, `title`, or `value`.
- Removed the remaining gates: no card-title check inside "Needs review", and no blue/color test outside it. Any visible Allow button on the muse.ai page gets clicked.

## 1.4.0

- Loosened matching: any short button label starting with "Allow" counts, not just exact "Allow" / "Allow once".
- Cards outside the "Needs review" section (e.g. Computer Control) are now caught too: any visible blue "Allow…" button on the muse.ai page gets clicked.

## 1.3.0

- Check interval: `2 minutes` → `30 seconds` (`INTERVAL_MIN` from `2` to `0.5`, Chrome's fastest allowed alarm period).
- Click delay is now randomized `0.5–1s` instead of a fixed `2s`, via new `CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS` constants (replacing `CLICK_DELAY_MS`).

## 1.2.0

- "Allow once" now always goes through the dropdown's "Always allow" option instead of clicking "Allow once" directly, so the same site doesn't keep asking.

## 1.1.0

- Added picking "Always allow for this website" from the Allow dropdown menu.

## 1.0.0

- Initial release: clicks "Allow" on Muse's "Needs review" approval prompts in an open muse.ai tab, every 2 minutes.
