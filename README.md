# LogicMap

**把一篇文章摊开，看作者怎样把你从问题带到结论。**

读一篇教程，记住“三种方法”很容易。更值得留下的是作者为什么先教第一种，第二种替谁解决了什么问题，第三种又在哪里回到第一种。LogicMap 把这条线画出来，也把每个判断的出处留在节点里。

[打开交互演示](https://kanshao2077.github.io/logicmap/) · [阅读 Skill 指令](SKILL.md) · [查看结构化源文件](examples/tutorial.json)

![LogicMap 教学样例，左侧是文章主旨，右侧沿原文展开方法与条件](docs/tutorial.png)

## 一张图，两种读法

先看主线。从左向右读标题与分支，可以看见作者如何提问、解释、举例、收束。再点开细节，查看节点对应的内容和原文位置。比如配音教程里，“多人对话分别绑定音频”与“混有多人时截取目标声段”都涉及多人，解决的却是制作中两个不同的问题。

![深色模式下点开节点，查看原文依据](docs/detail.png)

发现理解偏差，可以双击详情中的文字原位修改。点到别处应用，Esc 取消；点「下载修订版」把改动带走。保存下来的 HTML 可以断网打开，也可以继续编辑。

## 在 Codex 中使用

将仓库安装到用户级 Skills 目录。已安装 Git 的 macOS、Linux 或 Windows PowerShell 用户可以运行：

```sh
git clone https://github.com/kanshao2077/logicmap.git "$HOME/.agents/skills/logicmap"
```

新开一个 Codex 聊天，附上文章、文档或可访问的网页链接，输入：

```text
$logicmap 帮我整理这篇文章的逻辑导图，保留关键案例和原文依据。
```

生成端需要 Node.js。Codex 负责读取材料、理解内容并生成 JSON；PDF、扫描件和网页的读取能力取决于当前 Agent 的工具。LogicMap 的渲染脚本将 JSON 排成一份独立 HTML，浏览端无须安装依赖或配置 API 密钥。

交付导图时也会审读原文。若前后说法冲突、例子撑不起结论，或策划与口播指向不同素材，回复会标出原文位置，说明影响，并给出具体改法。

## 三份可直接打开的样本

| 材料 | 可以观察什么 |
| --- | --- |
| [配音一致性教程](https://kanshao2077.github.io/logicmap/examples/tutorial.html) | 教学步骤如何展开，几个方法如何回扣到同一个原则 |
| [MX Master 3S 测评节选](https://kanshao2077.github.io/logicmap/examples/review.html) | 相同的产品，在办公与游戏两种用途下为何得到不同评价 |
| [Nielsen 的小样本测试文章](https://kanshao2077.github.io/logicmap/examples/essay.html) | 研究观察如何导出预算建议，这个建议又有哪些适用条件 |

## 从源文件重新渲染

```sh
node scripts/render.mjs examples/tutorial.json my-map.html
```

每份图都可以保留一份可读的 JSON。打开它，可以看到标题、节点详情、原文依据以及父子关系。布局支持思维导图、流程和章节树。D3、Lucide 图标和 Manrope 字标均随 HTML 提供，许可声明见 assets 目录及页面源码。

## 图片、草稿与最近导图

思维导图首次打开时按窗口试排，优先选用整图可读字号较大的一种。详情中的「补充资料」可展开填写空字段，文档来源在根节点查看。原文有具体问题时，对应节点会显示审读备注。点击底部缩放百分比可切换单侧与双侧布局。点击节点旁的小圆点可单独收放分支。

底部工具栏可复制当前展开状态的整图；节点详情内可复制当前分支。图片按内容范围裁切，剪贴板权限受限时自动下载。节点编辑生效时会尝试保存本地草稿，再次用同一浏览器打开同一路径可恢复。跨设备保存请下载修订版 HTML。

在 Codex 中说“找回上次的配音导图”，或运行 `node scripts/history.mjs 配音` 查询本机最近生成的导图。浏览记录不会打包进 HTML。

修订版以文档标题命名。把下载的 HTML 附到下一次聊天，说“接着这版改”，即可沿用其中的节点和备注。也可运行 `node scripts/read-revision.mjs 修订版.html 新版本.json` 提取数据。
