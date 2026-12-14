**中文** | [English](README.en.md)

# Muse 自动投简历

## 第一步，也是最重要的一步：找职位（Job Sourcing）

自动投递能不能跑起来，先看**找职位**这一步做得好不好。

**Filter（过滤）、Target（定目标）、Find the target roles（找到真正对口的职位）**，是整套系统里最重要的部分。

投递本身只是填表，Muse 填得很快。

真正决定结果的，是你让它去投哪些职位：对口、新鲜、没投过、公司愿意要你这类候选人。

常用的找职位方式有三种：

### 方式一：在 LinkedIn 上找

- 在 LinkedIn 上按职位名称、地点、发布时间搜。
- LinkedIn 只用来**发现**职位，找到以后去公司官网投递，不用 "Easy Apply"。
- 好处是覆盖面大、新职位出现得快。
- 缺点是同一个职位会被很多渠道重复发布，要做好去重。

### 方式二：直接看 Greenhouse（和同类招聘系统）

- 很多公司的招聘页跑在 Greenhouse、Lever、Ashby、Workday 这类系统上。
- 直接去这些公司的招聘板上看，或者用 Greenhouse 自己的站内搜索，一次扫很多家公司。
- 好处是职位信息最准：发布时间、刷新时间、薪资范围、地点都写在官方页面上。
- 注意节奏：Greenhouse 是个好东西，慢慢投，一次一个，不要把通道刷爆、被限流。

### 方式三：先做 research，列出每个行业的 Top 公司名单

- 先研究，再投递：把你目标行业里最好的公司列出来，Top 100、Top 300、Top 500 都可以。
- 比如科技行业一份、金融科技一份、量化一份、医疗一份。
- 把名单做成一个文件，存到 GitHub 里，然后告诉 Muse："按这个名单，一家一家去投。"
- 也可以反过来：直接让 Muse 去搜某个行业的 Top 几百家公司，让它自己生成名单，你检查一遍再开始投。
- 有了名单，投递就有了顺序：先投排名靠前的，再往后扫；过一段时间（比如每周两次）把整个名单重新扫一遍，只投新出现的职位。

本仓库自带两份现成的名单，可以直接用，也可以照着改：

- [Top 100 Tech Companies](company-lists/Top%20100%20Tech%20Companies.md)
- [Top 100 Quant And Fintech Firms](company-lists/Top%20100%20Quant%20And%20Fintech%20Firms.md)

三种方式可以混着用：名单保证覆盖面，Greenhouse 保证信息准确，LinkedIn 补漏。

---

## 这套东西是干什么的

让 **Muse**（https://muse.ai 上的 AI 助手）按你的要求，24 小时自动帮你投简历。

**任何专业都能用**，不只是程序员：你告诉 Muse 要找什么职位名称、什么级别、哪些关键词要过滤掉。

**我们在干什么，用最简单的话说：**

1. **设置一次 Muse**：填好说明书文件，上传简历。之后 Muse 就按你的要求自动找职位、自动投递。

2. **安装 Chrome 插件，电脑一直开着**：插件会在上传简历时自动点允许按钮（Allow once / Allow），上传不会卡住等你。

3. **验证链接每小时点一次**：招聘网站发来的"点链接验证账号"邮件，由每小时跑一次的定时任务去点。

---

## 最近的策略更新（2026 年 12 月）

细节全在 [muse-prompt.md](muse-prompt.md) 里。这里是最近几个月实测下来、值得写进说明书的经验：

- **新鲜度按刷新日期算。** 很多职位会定期刷新（refresh）重新出现在列表前面。判断一个职位"新不新"，看招聘板上的刷新/更新日期，不只看首次发布日期。我们现在用的上限是 30 天（按刷新日期算）。

- **先 sourcing，后投递。** 先把候选职位找全、筛好、排好队，再一个一个慢慢投。不要找到一个投一个、更不要一口气全投出去——节奏太快容易触发网站的风控。

- **投递节奏要像真人。** 一次投一个，点 Submit 之前停几秒，每投 8–10 个休息几分钟。慢一点，通道活得久。

- **去重做到职位编号级别。** 同一个职位（公司 + 职位 + 编号）绝不投两次。投之前查记录表；公司换个名字、职位换个链接、从别的渠道跳转过来的，都要能认出来是同一个。

- **每家公司有上限。** 同一家公司一天投几个、同时在流程里的申请最多几个，都要设上限，避免把一家公司刷爆、被系统直接拒掉。

- **签证那句话要看原文。** 只有职位描述里明确写了"不提供 sponsorship""只收绿卡/公民"才跳过；标签、猜测都不算。说不办首次工作签证，和说不办签证转换，是两回事——如果你要的是转换，只有明确说不办转换的才算排除你。一旦某家公司明确写了不办，就把这家公司整体拉黑，不再投它的任何职位。

- **看到验证码就记下来。** 哪个网站弹了 CAPTCHA，就把这家公司记进验证码名单，以后不再自动投它，不硬闯。

- **登录走完整流程。** 所有网站用同一套邮箱和密码：先试单点登录，再查有没有现成账号，没有就注册，密码不对就重置成你常用的那套。登录失败的，记下卡在哪一步，攒到每天晚上的汇报里统一处理，白天不要弹一堆卡片打扰你。

- **汇报只报数字。** 每两小时一份简单汇报：今天投了多少、昨天多少、总共多少。其他信息不要发。工作全部在后台浏览器里跑，不要弹窗。

- **计数以提交成功页面为准。** 点完 Submit 看到"申请已收到"的页面，就算投递成功并记账；不需要等确认邮件，汇报也不用去翻邮箱。

- **不编、不猜。** 表格里的问题只按你给的资料回答；资料里没有的、又必须填的，停下来问你，或者跳过这个职位。

---

## 设置步骤（照着做）

**准备好：**

- **简历** PDF。

- **求职信（cover letter）** PDF（可选）。

- 一个**只用来求职的 Gmail**。最好新建一个，这样求职邮件不会和私人邮件混在一起。

**第 1 步：拿到说明书文件**

1. 打开说明书文件：**[muse-prompt.md](muse-prompt.md)**。

2. 下载它：点文件右上角的**下载按钮**（向下的箭头 ⬇）。

**第 2 步：填两个框（最关键的一步）**

3. 打开下载好的文件：

   - **Windows：** 右键 → **打开方式** → **记事本**。

   - **Mac：** 右键 → **打开方式** → **文本编辑**。

4. 在文件最上面的 **✏️ STEP 1: FILL IN YOUR INFORMATION HERE** 下面有两个框。把每一个 **`____`** 换成你自己的信息。只需要填这两个框，文件里别的地方都不用改：

   - **Box A：关于你。** 姓名、邮箱、电话、学历、工作年限、签证情况等。

   - **Box B：投什么工作。** 关键词都在这里，填法如下：

     - `[TARGET_TITLES]`：想投的职位名称，写好几个，用逗号分开。公司对同一个职位叫法不同，比如：

       ```

       [TARGET_TITLES]  = Data Analyst, Business Analyst, BI Analyst

       ```

     - `[BACKUP_TITLES]`：备选职位名称，主力职位投完以后用，比如 `Reporting Analyst, Operations Analyst`。

     - `[TARGET_LEVELS]`：级别，比如 `junior, mid-level` 或 `mid-level, senior`。

     - `[SKIP_KEYWORDS]`：过滤词。职位名称里带这些词的，一律跳过。比如：

       ```

       [SKIP_KEYWORDS]  = senior, staff, principal, manager, intern, internship

       ```

       - 有几年经验？过滤掉 `principal, staff, director, intern, internship, new grad, graduate, lead`。

       - 学生或应届生？过滤掉 `senior, staff, principal, lead, manager`。

     - `[MAX_YEARS_REQUIRED]`：职位要求年限超过这个数就跳过。可以比你真实年限写高一点（比如你有 3 年，写 5）。

     - `[MUST_HAVE_KEYWORDS]`：好职位通常会提到的词，比如 `Python, SQL`；没有就写 `none`。

     - `[TARGET_LOCATIONS]`：想去的地方，比如 `anywhere in the US`、`remote only`、`Bay Area, Seattle`。

     - `[YOUR_COMP_FLOOR]`：最低年薪，比如 `$130k`；不确定就写 `any`。写太高会没职位可投。

     - `[YOUR_DO_NOT_APPLY_LIST]`：永远不投的公司，没有就写 `none`。

     Box B 下面有**现成的例子**：程序员、应届生、数据分析、市场营销、机械工程、实习。挑一个最接近你的，复制过来再改。

**第 3 步：把文件交给 Muse**

5. **保存**文件。

6. 打开 **https://muse.ai** 并登录，开一个**新对话**。

7. 上传 **3 个文件**：填好的 `muse-prompt.md`、简历 PDF、求职信 PDF。

8. 复制下面这段话，**粘贴到对话里**发给 Muse：

   > Read muse-prompt.md. These are your rules for applying to jobs for me. My resume and cover letter are attached. Set up the scheduled job-application tasks
described in Part 1, then walk me through the setup checklist in Part 6.9.

9. Muse 会请你**连接求职 Gmail**、**保存各个招聘网站的登录信息**。按它说的做就行。

> 🔒 不要在聊天里输入密码。需要密码时，Muse 会弹出一个安全的输入框。

**第 4 步：安装 Chrome 插件，电脑一直开着**

- 安装仓库里的 Chrome 插件（`muse-auto-allow-chrome/`）。

- 电脑保持开机。插件会在上传简历时自动点 **Allow once** / **Allow**，你不用守着点。

- **Mac 版（`muse-auto-allow-mac (deprecated)/`）已经不用了，全部改用 Chrome 插件。** Mac 文件夹留着只是存档，不要再装。

**Chrome 插件和 Needs approval 怎么配合：**

- 插件打开着，Muse 在后台投递。
- 网页上如果出现 **Needs approval**，点 **Review**。
- 点完以后，右边会出现一个面板。
- 点面板上第二个小图标，就是那个**小盾牌**。
- 停在小盾牌这一页就行了，不用再点别的。
- 之后新的 approval 会出现在这里，插件会自动点允许，投递不会卡住等你。

![Needs approval 右边面板，停在小盾牌这一页](docs/needs-approval-panel.png)

**第 5 步：放着让它跑**

- Muse 会按短周期一直找职位、投递，你不用守着看。

- 只有几件事需要你：点验证链接、做 Muse 拿不准的选择、回它的问题。其他时间不用管。

- 想停就停：在 Muse 里暂停它的定时任务。

---

## 遇到问题？

| 你看到的 | 怎么办 |
|---|---|
| Muse 说找不到验证码 | 确认 Muse 连的是你的**求职** Gmail。如果网站是发短信，看下面的"把短信验证码转发到 Gmail"。 |
| 一整天都没有新投递 | 多半是新鲜职位被投完了。让 Muse 放宽新鲜度窗口，或者往前回扫一两个月、sourcing 先行、再一个一个慢慢投。也可以扩名单：让 Muse 再 research 一份 Top 300。 |

**全部停止：** 在 Muse 里暂停它的定时任务。

---

## 可选的额外功能

刚开始用不到，以后需要再加。

<details>

<summary><b>自动打开"验证邮箱"链接（Claude）</b></summary>

有些招聘网站会发一封带链接的邮件，比如"点击验证你的账号"。Muse 打不开这种链接，Claude 桌面应用可以每小时帮你打开。

1. 打开 [claude-job-email-verifier.md](claude-job-email-verifier.md)，把 `<YOUR_JOB_APP_GMAIL>` 换成你的求职 Gmail，把 `<YOUR_AGENT_NAME>` 换成 `Muse`。

2. 在 **Claude** 桌面应用里：设置 → **Connectors** → **Gmail** → 连接求职 Gmail。

3. 在 Claude 聊天里输入：_"create a scheduled task that runs every hour with this prompt"_，再把那个文件第 2 节的内容粘贴进去。

4. 给这个任务打开 **Automatically approve** 和 **Require this computer**。

5. 自己先手动跑一次，它要打开招聘网站时点 **Allow**。

验证过的邮件在 Gmail 里会带 `ats-verified` 标签。

</details>

<details>

<summary><b>把短信验证码转发到 Gmail（iPhone）</b></summary>

有些网站用短信发验证码。Muse 只能读邮件，所以让 iPhone 把这些短信转成邮件。

1. iPhone → **快捷指令** App → **自动化** → **+** → **信息**。

2. **信息包含**：`code` → 选**立即运行** → **下一步**。

3. 添加操作**发送电子邮件**：

   - 收件人：你的求职 Gmail。

   - 主题：`SMS code`。

   - 正文：点一下 → 选 **快捷指令输入 → 内容**。

   - 点这个操作上的小箭头，**关掉**"显示撰写表单"。

4. 对其他关键词（比如 `verification`、`验证码`）各做一个。

5. 测试：让一个网站给你发短信验证码，看邮件有没有到。

</details>
