# heige-animation · 像素黑哥动画工程

问问黑哥（HeiGeAi）的像素角色动画工程，fork 自 [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase)。在原项目的 p5.js 水彩引擎旁边加了一套像素后端：像素黑哥（四个朝向、31 种情绪、手势、走路）、像素 Clawd、像素 DeepSeek，以及「像素游戏动画」套件（幕布舞台、聚光灯、金框游戏 UI、章节栏、关键词字幕），问问黑哥的像素视频都用它做。

## 日常像素黑哥

主角使用无兔标的日常版。可查看[角色实现](src/pixel/heige.js)与[角色注册表](src/pixel/models/models.js)。旧片所用的绑定和程序保留供工程复现。

![日常像素黑哥的视角、步态和动作](docs/roster/heige-views.jpg)

- 17 位模型角色的分组图见[海外四位](docs/roster/01-overseas.jpg)、[平台四位](docs/roster/02-platform.jpg)、[国产五位](docs/roster/03-cn-a.jpg)和[国产四位](docs/roster/04-cn-b.jpg)。另有 [DeepSeek 表情动态表](docs/roster/emotions.webp)。
- 武馆配角见[两座山门](docs/wuxia/02-gates.jpg)和[街坊](docs/wuxia/03-town.jpg)。

在工程目录导出日常版设定图

```sh
node render.mjs --page=pixel.html --loop=pxHeigeViews --stills=0.5 --out=out/pixel/heige_views
```

**代码许可**

HeiGeAi 原创的像素后端及新增代码采用 [MIT + NO CLAUDE (MITNC-1.0)](LICENSE)。第 2 条排除 Anthropic 等主体。ClaudeAnimationBase 上游代码、其他作者的贡献和此前的 MIT 版本保留[原 MIT 许可与版权声明](NOTICE.md)。角色形象另见 [CHARACTERS.md](CHARACTERS.md)。

Only HeiGeAi’s original pixel back end and additions are covered by [MITNC-1.0](LICENSE). Upstream code and earlier MIT versions retain the [original MIT terms and copyright notices](NOTICE.md).

The original English README follows.

---

# Claude Animation Base

This is a small starter kit with code, instructions and assets for animating a character in [p5.js](https://p5js.org) and [p5.brush](https://github.com/acamposuribe/p5.brush) with Claude Opus 5.5. It's based on the code from the music video [I'm Upping My P(doom)](https://github.com/JohnHeibel/PDoomVideo) and an analysis of what the model did and didn't do well. I highly recommend playing around with your prompting: make it give you the storyboard before coding, give it very broad instructions, try being very specific, ask for subagents, and try a bunch of other fun ways of testing the model's capabilities. In my testing, it can do a lot with very little, but it's also quite accurate when you give it more requirements. Also try asking the model to swap out the character or make new emotions or costumes, give it your own reference images, and try many other fun things like that. I've found that the reasoning level corresponds to how "extravagant" and detail-oriented the model makes the scene. All test videos were generated with Opus 5.5 on xhigh reasoning in Claude Code.

![Clawd's emotions, animated](docs/emotions.webp)

## Make a video

Clone it, open it in Claude Code (or any coding agent) and ask for what you want:

> Read ANIMATION_GUIDE.md, then make a 15-second video of Clawd trying to catch a butterfly.

The model storyboards first, builds shot by shot, renders contact sheets to check its own work, and writes `out/video.mp4`. [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) holds the rules it follows: handmade, alive, one piece, no text, transitions always, something happens in every scene, and a solid medium of brush strokes, flat 2D and boiling linework. It also covers timing for the viewer and the core principles of character animation.

## Run it yourself

You need Node.js, Google Chrome and FFmpeg with ffprobe. Use `--chrome=<path>` or `CHROME_PATH` to pin an executable. The renderer also checks Playwright browser caches, including `PLAYWRIGHT_BROWSERS_PATH`. Both `--clip` and `--encode` require separate audio input and output files. They reject matching paths, symlinks and hard links to the same local source, including percent-encoded file URLs and audio selected by the project or saved frame job. A frame job stores its audio source in `out/frames/latest.json`. Keep this local file private when using signed audio URLs. They also check the encoded frame count before replacing the destination. Run `node --test tests/*.test.mjs` to exercise both paths with a local canvas.

Without a dedicated GPU, p5.brush's watercolour fills make render times fairly slow, measured in seconds per frame. If you're running on integrated graphics, I recommend asking the model to avoid those fills and replace them with something else appropriate. (I love the look of the watercolours, though.)

```bash
npm install
node render.mjs --clip --out=out/video.mp4
```

That renders the 11-second demo in [src/scenes/demo.js](src/scenes/demo.js). Open [studio.html](studio.html) in Chrome to scrub through it. Add `?loop=emotions` or `?loop=views` to see the model sheets. If Chrome isn't in a standard location, pass `--chrome=<path>` or set `CHROME_PATH`.

On Linux, `render.mjs` starts Chrome with `--no-sandbox` (Ubuntu 23.10+ blocks Chrome's sandbox in headless use) and also finds a Chromium installed by Playwright. With no GPU at all, add `--soft-gl` to render WebGL in software: slow on watercolour fills, but it works. On a headless Linux machine with an NVIDIA GPU (a cloud or cluster node), add `--gpu-angle=gl-egl` (or `vulkan`); `node gpu_probe.mjs <chrome path>` shows which renderer each set of flags gets.

## Pixel back end

The same emotions, moves and turns also drive pixel-art characters: `pixel.html` draws into a small canvas and blows it up with hard edges, every pixel the same size. It comes with 黑哥 (four views, 31 emotions with drawn gestures, walk cycles) and pixel Clawd. See the Pixel back end section of the guide.

```bash
node render.mjs --page=pixel.html --loop=pxActing --clip --fps=24 --out=out/pixel/acting.mp4
```

## What's here

| path | what it is |
|---|---|
| [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) | The rules, the workflow and the full API. Read it first. |
| [src/clawd.js](src/clawd.js) | Clawd: views, emotions, eyes, mouths, hats, emotes, dances |
| [src/motion.js](src/motion.js) | Tempo, easing, timing and motion helpers, shared by both back ends |
| [src/core.js](src/core.js) | The painted engine: boil, painting, camera, light, paper |
| [src/timeline.js](src/timeline.js) | Shots, loops and the brush-wipe transition |
| [src/config.js](src/config.js) | Length and tempo |
| [src/scenes/](src/scenes/) | Your video goes here (the demo is an example) |
| [render.mjs](render.mjs) | Headless renderer: contact sheets, frame strips, crops, stills, MP4 |
| [pixel.html](pixel.html), [src/pixel/](src/pixel/) | The pixel back end: the same acting code drawn as pixel art, with 黑哥 and pixel Clawd |
| [tools/pixel/](tools/pixel/), [art/heige/](art/heige/) | Turning concept art into sprites, Perler-bead Starbound templates & part extractors (`starbound_bead.py`, `build_heige_q_rig.py`, `green_scan.py`), and Starbound `.png`/`.frames` sheets |
| [docs/](docs/) | Model sheets: [emotions](docs/emotions.jpg) (also [animated](docs/emotions.webp)) and [views, motion and hats](docs/views.jpg) |
