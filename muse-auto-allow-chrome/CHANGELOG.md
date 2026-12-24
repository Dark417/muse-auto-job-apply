# Changelog

All notable changes to the Muse Auto Allow Chrome extension are documented here, newest first.

## 1.5.0

- No need to stay on the Approvals (shield) page any more. When a check sees Muse's "needs approval" notice in the main chat, it clicks **Review**, waits for the right-hand panel, switches to the shield tab, then approves as usual. With no notice, it doesn't touch the page.

## 1.4.0

- Check interval: `30 seconds` → `10 seconds`. Chrome alarms can't fire faster than every 30 seconds, so each alarm now runs 3 scans, 10 seconds apart (`SCAN_EVERY_MS`).
- Scans never overlap, so a slow scan can't click the same prompt twice.
- The log keeps 600 lines instead of 200, to cover the same length of time.

## 1.3.0

- Check interval: `2 minutes` → `30 seconds` (`INTERVAL_MIN` from `2` to `0.5`, Chrome's fastest allowed alarm period).
- Click delay is now randomized `0.5–1s` instead of a fixed `2s`, via new `CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS` constants (replacing `CLICK_DELAY_MS`).

## 1.2.0

- "Allow once" now always goes through the dropdown's "Always allow" option instead of clicking "Allow once" directly, so the same site doesn't keep asking.

## 1.1.0

- Added picking "Always allow for this website" from the Allow dropdown menu.

## 1.0.0

- Initial release: clicks "Allow" on Muse's "Needs review" approval prompts in an open muse.ai tab, every 2 minutes.
