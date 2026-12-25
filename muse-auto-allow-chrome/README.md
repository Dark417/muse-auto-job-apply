**中文** | [English](#english)

# Muse Auto Allow：Chrome 扩展（Windows 和 Mac）

一个 Chrome 扩展。Muse 网页版（muse.ai）请求批准时（比如上传简历），它会自动帮你批准。不用编译，也不用给系统权限。

- 每 **30 秒**检查一次打开着的 muse.ai 标签页，把所有待批准的请求都批准掉，每次点击之间随机间隔 0.5–1 秒。
- 蓝色按钮写 **"Allow"**：直接点。
- 蓝色按钮写 **"Allow once"**：说明旁边有下拉菜单。它会打开下拉菜单，点 **"Always allow"**（永远允许），不点 "Allow once"。这样同一个网站以后就不再问。万一找不到 "Always allow"，才退回去点 "Allow once"，免得 Muse 卡住。
- 两步卡：先点 **"Review…"**，再点 **"Allow xxx"**（"Allow"、"Allow once"、"Allow for this task"、"Allow computer control" 都算）。
- 文字对不上时：批准卡里第一个按钮就是 Review 或 Allow，第二个是 Deny，直接点第一个。
- ⚠️ 它会批准**所有**请求，不只是上传。只想批准上传，见下面"自定义"。

## 安装（只需一次）

1. 下载代码：`git clone https://github.com/Dark417/muse-auto-job-apply`，或者在 GitHub 上点 **Code → Download ZIP** 再解压。
2. Chrome 打开 `chrome://extensions`。
3. 打开右上角的**开发者模式**。
4. 点**加载已解压的扩展程序**，选 **`muse-auto-allow-chrome`** 文件夹（里面有 `manifest.json` 的那个）。
5. 可选：点工具栏的拼图图标，把 **Muse Auto Allow** 固定到工具栏。

Edge、Brave、Arc 等基于 Chromium 的浏览器也一样能用。

## 使用

1. 在 Chrome 里打开 https://muse.ai 并登录。
2. 打开**右侧面板**，点 **Approvals** 标签（盾牌图标），会看到 "Needs review" 列表。
3. 1.8.0 起不用停在这里。扩展自己保持一个固定的后台 muse.ai 标签页（不抢焦点、不被 Chrome 休眠、每 5 分钟后台刷新），面板关着它会自己打开 Approvals。电脑唤醒/解锁时它立刻清一遍积压，不用切到这个界面。

点工具栏上的扩展图标，可以：
- **打开 / 关闭**扩展，
- **Run now**：马上检查一次，
- 看**日志**，比如 `Allow pressed: Allow Luna to upload … [Always allow for this website]`。方括号里是它选的选项。

工具栏图标上的数字，是上一次检查批准了几个。

## 保持运行

- **Chrome 要开着**（可以最小化、可以在后台）。muse.ai 标签页扩展自己保持，不用你开。
- 电脑睡眠时任何插件都跑不了；唤醒后它自动清积压。想夜里也实时清，电脑就不能睡（见下）。
- **电脑不能睡眠：**
  - **Windows：** 设置 → 系统 → **电源** → 插电时睡眠设为**从不**。锁屏没关系。
  - **Mac：** 见[主 README](../README.md) 第 3 步。

## 更新

`git pull`（或重新下载 ZIP），然后在 `chrome://extensions` 里点 Muse Auto Allow 上的**刷新** ↻ 图标。

## 常见问题

| 日志里看到 | 怎么办 |
|---|---|
| `No muse.ai tab open` | 在 Chrome 里打开 https://muse.ai，标签页不要关。 |
| `Pass: nothing to approve (… sections 0 …)`，但明明有请求 | 那个标签页没停在 Approvals 页面。打开右侧面板，点 Approvals，然后点 **Run now**。 |
| 很久都没有新日志 | 扩展是打开的吗？电脑睡着了吗？Chrome 是不是让标签页休眠了（见"保持运行"）？ |
| `Tab … error: …` | 在 `chrome://extensions` 里刷新扩展，再刷新 muse.ai 标签页。 |
| `[Allow once (no Always allow found)]` | 下拉菜单没打开，或者里面没有 "Always allow"。请求还是批准了（只批准一次）。把打开的下拉菜单截图发给维护者，或者看 `background.js` 里的 `allowAlways`。 |

## 自定义

改 `background.js`，然后在 `chrome://extensions` 里刷新扩展：
- 开头的 `INTERVAL_MIN`（检查间隔，分钟）、`CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS`（每次点击之间的随机间隔范围）、`MAX_CLICKS_PER_PASS`（每次最多点几个）。Chrome 最快 30 秒检查一次。
- 只批准上传：在 `findNext()` 里把 `if (title)` 改成 `if (title && /upload/i.test(title))`。排在最上面的非上传请求会停在那里等你处理。

## 文件

| 文件 | 是什么 |
|---|---|
| `manifest.json` | 扩展的配置。只请求访问 `https://muse.ai/*`。 |
| `background.js` | 定时器和点击逻辑。 |
| `popup.html`、`popup.js` | 开关、Run now 按钮和日志。 |
| `CHANGELOG.md` | 版本更新记录（按时间倒序）。 |

---

<a id="english"></a>

# Muse Auto Allow: Chrome extension (Windows and Mac)

A Chrome extension that approves Muse's requests on muse.ai (for example, uploading your resume) for you. Nothing to build, and no system permissions.

- Every **30 seconds** it checks your open muse.ai tabs and approves every waiting request, 0.5–1 second apart (randomized).
- Blue button says **"Allow"**: it clicks it.
- Blue button says **"Allow once"**: that means there's a dropdown next to it. It opens the dropdown and clicks **"Always allow"** instead of "Allow once", so that site doesn't ask again. Only if "Always allow" can't be found does it click "Allow once", so Muse doesn't get stuck.
- Priority: **Always** first (including Always inside the dropdown next to Allow — Always is not always the first button), then **"Allow xxx"** ("Allow", "Allow once", "Allow for this task", "Allow computer control").
- Two-step cards: **"Review…"** is clicked first, then the same Always → Allow priority applies on step 2.
- If the wording matches neither, the first button on the approval card is clicked — first is Review or Allow, second is Deny.
- ⚠️ It approves **every** request, not just uploads. To approve only uploads, see "Customize".

## Install (once)

1. Download the code: `git clone https://github.com/Dark417/muse-auto-job-apply`, or on GitHub click **Code → Download ZIP** and unzip.
2. In Chrome, go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the **`muse-auto-allow-chrome`** folder (the one with `manifest.json`).
5. Optional: click the puzzle icon in the toolbar and pin **Muse Auto Allow**.

It also works in other Chromium browsers like Edge, Brave and Arc.

## Use

1. Open https://muse.ai in Chrome and sign in.
2. Open the **right-hand panel** and click the **Approvals** tab (shield icon). You'll see the "Needs review" list.
3. Since 1.8.0 you don't have to stay there. The extension keeps its own pinned background muse.ai tab (never steals focus, marked non-discardable, refreshed in the background every 5 minutes) and opens the Approvals panel itself if it is closed. On wake/unlock it clears the backlog at once — no tab switch needed.

Click the extension's toolbar icon to:
- turn it **on / off**,
- **Run now**: check right away,
- see the **log**, e.g. `Allow pressed: Allow Luna to upload … [Always allow for this website]`. The part in brackets is the option it chose.

The number on the toolbar icon is how many requests it approved in the last check.

## Keep it running

- **Keep Chrome running** (minimized/background is fine). The extension keeps the muse.ai tab itself.
- Nothing can run while the computer is asleep; on wake the backlog clears by itself. For real-time clearing overnight, the computer must not sleep (below).
- **Don't let the computer sleep:**
  - **Windows:** Settings → System → **Power** → when plugged in, sleep after **Never**. A locked screen is fine.
  - **Mac:** see Step 3 in the [main README](../README.en.md#step-3-turn-it-on-and-leave-muse-open).

## Update

`git pull` (or download the ZIP again), then click the **reload** ↻ icon on Muse Auto Allow at `chrome://extensions`.

## Common problems

| The log says | What to do |
|---|---|
| `No muse.ai tab open` | Open https://muse.ai in Chrome and keep the tab open. |
| `Pass: nothing to approve (… sections 0 …)`, but requests are waiting | That tab isn't on the Approvals page. Open the right-hand panel, click Approvals, then click **Run now**. |
| Nothing new for a long time | Is the extension on? Is the computer asleep? Did Chrome put the tab to sleep (see "Keep it running")? |
| `Tab … error: …` | Reload the extension at `chrome://extensions`, then reload the muse.ai tab. |
| `[Allow once (no Always allow found)]` | The dropdown didn't open, or has no "Always allow". The request was still approved (once). Send a screenshot of the open dropdown to the maintainer, or see `allowAlways` in `background.js`. |

## Customize

Edit `background.js`, then reload the extension at `chrome://extensions`:
- `INTERVAL_MIN` (minutes between checks), `CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS` (random delay range between clicks) and `MAX_CLICKS_PER_PASS` (most clicks per check) are at the top. Chrome won't check more often than every 30 seconds.
- To approve only uploads: in `findNext()`, change `if (title)` to `if (title && /upload/i.test(title))`. A non-upload request at the top then waits for you.

## Files

| File | What it is |
|---|---|
| `manifest.json` | Extension settings. Only asks for access to `https://muse.ai/*`. |
| `background.js` | The timer and the clicking. |
| `popup.html`, `popup.js` | The on/off switch, Run now button and log. |
| `CHANGELOG.md` | Version history, newest first. |
