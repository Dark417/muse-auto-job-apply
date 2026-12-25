**中文** | [English](#english)

# Muse Auto Allow：Chrome 扩展（Windows 和 Mac）

一个 Chrome 扩展。Muse 网页版（muse.ai）请求批准时（比如上传简历），它会自动帮你批准。不用编译，也不用给系统权限。

- 每 **10 秒**检查一次打开着的 muse.ai 标签页，把所有待批准的请求都批准掉，每次点击之间随机间隔 0.5–1 秒。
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
2. 标签页不要关。它可以放在后台，停在主聊天界面也行。

> 不在 **Approvals**（盾牌）页面也没关系：扫描时如果看到 "needs approval" 提示，它会自动点 **Review**，等右侧面板打开后切到盾牌，再批准。没有提示时，它不会动你的页面。

点工具栏上的扩展图标，可以：
- **打开 / 关闭**扩展，
- **Run now**：马上检查一次，
- 看**日志**，比如 `Allow pressed: Allow Luna to upload … [Always allow for this website]`。方括号里是它选的选项。

工具栏图标上的数字，是上一次检查批准了几个。

## 保持运行

- **Chrome 和 muse.ai 标签页要一直开着。**
- **不让 Chrome 休眠这个标签页：** Chrome 设置 → **性能** → **始终让这些网站保持活动状态** → **添加** → `muse.ai`。
- **电脑不能睡眠：**
  - **Windows：** 设置 → 系统 → **电源** → 插电时睡眠设为**从不**。锁屏没关系。
  - **Mac：** 见[主 README](../README.md) 第 3 步。

## 更新

`git pull`（或重新下载 ZIP），然后在 `chrome://extensions` 里点 Muse Auto Allow 上的**刷新** ↻ 图标。

## 常见问题

| 日志里看到 | 怎么办 |
|---|---|
| `No muse.ai tab open` | 在 Chrome 里打开 https://muse.ai，标签页不要关。 |
| `Pass: nothing to approve (… sections 0 …)`，但明明有请求 | 它没认出页面上的 "needs approval" 提示。手动打开右侧面板，点 Approvals（盾牌），再点 **Run now**。 |
| `Needs approval: … didn't open` 或 `… couldn't switch …` | 看到了提示，但没能打开盾牌页面。手动打开一次；如果一直这样，可能是 Muse 改了界面，看 `background.js` 里的 `openApprovals`。 |
| 很久都没有新日志 | 扩展是打开的吗？电脑睡着了吗？Chrome 是不是让标签页休眠了（见"保持运行"）？ |
| `Tab … error: …` | 在 `chrome://extensions` 里刷新扩展，再刷新 muse.ai 标签页。 |
| `[Allow once (no Always allow found)]` | 下拉菜单没打开，或者里面没有 "Always allow"。请求还是批准了（只批准一次）。把打开的下拉菜单截图发给维护者，或者看 `background.js` 里的 `allowAlways`。 |

## 自定义

改 `background.js`，然后在 `chrome://extensions` 里刷新扩展：
- 开头的 `SCAN_EVERY_MS`（检查间隔，毫秒，默认 10000）、`CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS`（每次点击之间的随机间隔范围）、`MAX_CLICKS_PER_PASS`（每次最多点几个）。Chrome 的定时器最快 30 秒触发一次，所以每次触发会连续检查 3 次，`INTERVAL_MIN` 不用改。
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

- Every **10 seconds** it checks your open muse.ai tabs and approves every waiting request, 0.5–1 second apart (randomized).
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
2. Keep the tab open. It can be in the background, and it can stay on the main chat.

> You don't have to be on the **Approvals** (shield) page: when a check sees a "needs approval" notice, it clicks **Review**, waits for the right-hand panel, switches to the shield tab, then approves. With no notice, it leaves your page alone.

Click the extension's toolbar icon to:
- turn it **on / off**,
- **Run now**: check right away,
- see the **log**, e.g. `Allow pressed: Allow Luna to upload … [Always allow for this website]`. The part in brackets is the option it chose.

The number on the toolbar icon is how many requests it approved in the last check.

## Keep it running

- **Keep Chrome and the muse.ai tab open.**
- **Stop Chrome from putting the tab to sleep:** Chrome Settings → **Performance** → **Always keep these sites active** → **Add** → `muse.ai`.
- **Don't let the computer sleep:**
  - **Windows:** Settings → System → **Power** → when plugged in, sleep after **Never**. A locked screen is fine.
  - **Mac:** see Step 3 in the [main README](../README.en.md#step-3-turn-it-on-and-leave-muse-open).

## Update

`git pull` (or download the ZIP again), then click the **reload** ↻ icon on Muse Auto Allow at `chrome://extensions`.

## Common problems

| The log says | What to do |
|---|---|
| `No muse.ai tab open` | Open https://muse.ai in Chrome and keep the tab open. |
| `Pass: nothing to approve (… sections 0 …)`, but requests are waiting | It didn't recognize the "needs approval" notice. Open the right-hand panel yourself, click Approvals (shield), then click **Run now**. |
| `Needs approval: … didn't open` or `… couldn't switch …` | It saw the notice but couldn't open the shield page. Open it once by hand; if this keeps happening, Muse may have changed its layout: see `openApprovals` in `background.js`. |
| Nothing new for a long time | Is the extension on? Is the computer asleep? Did Chrome put the tab to sleep (see "Keep it running")? |
| `Tab … error: …` | Reload the extension at `chrome://extensions`, then reload the muse.ai tab. |
| `[Allow once (no Always allow found)]` | The dropdown didn't open, or has no "Always allow". The request was still approved (once). Send a screenshot of the open dropdown to the maintainer, or see `allowAlways` in `background.js`. |

## Customize

Edit `background.js`, then reload the extension at `chrome://extensions`:
- `SCAN_EVERY_MS` (milliseconds between checks, default 10000), `CLICK_DELAY_MIN_MS` / `CLICK_DELAY_MAX_MS` (random delay range between clicks) and `MAX_CLICKS_PER_PASS` (most clicks per check) are at the top. Chrome's timer fires at most every 30 seconds, so each firing runs 3 checks; leave `INTERVAL_MIN` alone.
- To approve only uploads: in `findNext()`, change `if (title)` to `if (title && /upload/i.test(title))`. A non-upload request at the top then waits for you.

## Files

| File | What it is |
|---|---|
| `manifest.json` | Extension settings. Only asks for access to `https://muse.ai/*`. |
| `background.js` | The timer and the clicking. |
| `popup.html`, `popup.js` | The on/off switch, Run now button and log. |
| `CHANGELOG.md` | Version history, newest first. |
