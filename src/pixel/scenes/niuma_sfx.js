// pixel/scenes/niuma_sfx.js: the sound effects of V076 「牛马才是老板最顺手的大模型」 (niuma.js, niuma_b.js, niuma_c.js),
// for tools/video/mix.mjs. A cue is a phrase, a phrase with an offset ('phrase+0.3') or a time ('@0.15'). The film as
// delivered sets the voice, these effects and Blake's own BGM (黑哥专用BGM.mp3) to the balance of his own 剪映 mix of V075
// (effects 3.3 dB and the song 8.2 dB under the voice, as heard), each held under a limiter (Blake, 2026-11-21). A shot
// cuts in .15 s before its phrase, and a slam lands about .2 s after it starts, so most hits sit at the slam's offset
// plus .2.
//   node tools/video/mix.mjs src/pixel/scenes/niuma_data.js src/pixel/scenes/niuma_sfx.js out/video/niuma/voice.mp3 out/video/manong/sfx out/video/niuma/picture.mp4 <out.mp4>
//     --bgm=<黑哥专用BGM.mp3> --bgm-db=-7.4 --voice-db=16 --voice-limit=-2.5 --sfx-db=14.6 --sfx-limit=-2.5 --limit=-3 --abr=320k
var NIUMA_DIR = window.NIUMA_DIR = [
  // transitions: slide, iris, zoom and wipe whoosh; whips whoosh harder; glitch and pixelate crackle; cuts and dissolves stay silent
  ...['老板最顺手的大模型', '你看老板嘴上天天喊拥抱', '置顶的工作群就是现成的接口', '周一到周五塞工位上本地部署', '连他妈预训练经费都替公司省了',
    '高配版更是家里倒贴学费', '日常查资料', '我们这些牛马照样能识别', '怎么跑通', '用起来更是零门槛', '乱七八糟的表格', '一个月开',
    '就算公司资金紧张拖欠俩月', '最让老板欲罢不能的杀手锏还在最后', '既能无限接活', '所以说', '我是黑哥'].map(p => [p + '-0.15', { sfx: ['whoosh', -13] }]),
  ...['真正好使的', '开会敲打两句', '照样自己垫钱挤地铁来上班'].map(p => [p + '-0.15', { sfx: ['whoosh', -11] }]),
  ...['哪他妈有我们牛马省心', '老板只管张嘴要结果', '可要是交给牛马干砸了', '真正离不开的终极模型'].map(p => [p + '-0.15', { sfx: ['whoosh', -12] }]),
  ...['因为真', '随时在线索命', '跟不上节奏的', '连个他妈的罢工弹窗都不敢弹'].map(p => [p + '-0.15', { sfx: ['glitch', -11] }]),
  ...['周末两天自动切换远程云电脑模式', '自己就会熬夜内卷迭代'].map(p => [p + '-0.15', { sfx: ['glitch', -15] }]),

  // 开场: a year of test days flips by, the bulb, 悟透; the red X on the two winners, the trapdoors
  ...['@0.13', '@0.25', '@0.38', '@0.5', '@0.63', '@0.75'].map(c => [c, { sfx: ['tick', -12] }]),
  ['我才悟透', { sfx: ['ding', -7] }], ['我才悟透+0.3', { sfx: ['boom', -6] }],
  ['压根轮不到+0.05', { sfx: ['thud', -8] }], ['压根轮不到+0.2', { sfx: ['boom', -7] }],
  ['和豆包', { sfx: ['whoosh', -12] }], ['和豆包+0.24', { sfx: ['thud', -9] }], ['和豆包+0.36', { sfx: ['thud', -10] }],
  ['真正好使的+0.4', { sfx: ['type', -15] }], ['还得是工位上的牛马', { sfx: ['zap', -9] }], ['还得是工位上的牛马+0.45', { sfx: ['boom', -7] }],
  ['说的就是我+0.18', { sfx: ['thud', -8] }], ['还有屏幕前的你', { sfx: ['whoosh', -12] }], ['还有屏幕前的你+0.3', { sfx: ['boom', -7] }],

  // 为啥是牛马: the hug, the spin and the collar; DeepSeek's coins run out, 豆包 drowns in question marks; five stars
  ['拥抱+0.2', { sfx: ['pop', -11] }], ['拥抱+0.3', { sfx: ['ding', -8] }],
  ['为什么转头还是紧抓着活人不放+0.3', { sfx: ['whoosh', -12] }], ['紧抓着活人不放', { sfx: ['whoosh', -13] }], ['紧抓着活人不放+0.2', { sfx: ['boom', -7] }],
  ['充钱才能跑+0.2', { sfx: ['coin', -11] }], ['充钱才能跑+0.32', { sfx: ['coin', -11] }], ['充钱才能跑+0.44', { sfx: ['coin', -12] }],
  ['充钱才能跑+0.6', { sfx: ['alarm', -11] }], ['充钱才能跑+0.8', { sfx: ['thud', -9] }],
  ...['+0.1', '+0.25', '+0.4', '+0.55'].map(o => ['问急了还报错罢工' + o, { sfx: ['pop', -14] }]),
  ['问急了还报错罢工+0.7', { sfx: ['glitch', -9] }], ['问急了还报错罢工+0.9', { sfx: ['boom', -7] }],
  ...['+0.12', '+0.22', '+0.32', '+0.42', '+0.52'].map(o => ['哪他妈有我们牛马省心' + o, { sfx: ['pop', -12] }]),
  ['省心+0.2', { sfx: ['ding', -6] }],

  // 随叫随到: the cable plugs in; 在吗 at 23:47; the whole block lights up; stuffed into the rack; the weekend laptop;
  // 索M glitches out and 待命 snaps in
  ['就是现成的接口+0.48', { sfx: ['zap', -8] }], ['就是现成的接口+0.66', { sfx: ['thud', -9] }],
  ['在吗', { sfx: ['ding', -6] }], ['在吗+0.2', { sfx: ['thud', -8] }],
  ['随时调用任意一台牛马+0.05', { sfx: ['ding', -11] }], ['随时调用任意一台牛马+0.4', { sfx: ['whoosh', -12] }], ['任意一台牛马+0.2', { sfx: ['boom', -8] }],
  ['周一到周五塞工位上本地部署+0.6', { sfx: ['thud', -6] }], ['本地部署+0.2', { sfx: ['boom', -8] }],
  ['周末两天自动切换远程云电脑模式+0.2', { sfx: ['pop', -10] }], ['远程云电脑模式', { sfx: ['zap', -9] }], ['远程云电脑模式+0.2', { sfx: ['thud', -9] }],
  ['哦不对+0.2', { sfx: ['thud', -9] }], ['是随时待命', { sfx: ['pop', -9] }], ['是随时待命+0.2', { sfx: ['ding', -7] }],

  // 出厂预训练: ¥10亿 struck to ¥0 and the coins rain; the box shakes and bursts, the certificate; the family's wallets
  // empty in, the progress bar runs; the equipment slots light one by one
  ['都替公司省了+0.05', { sfx: ['zap', -10] }], ['都替公司省了+0.4', { sfx: ['coin', -8] }], ['都替公司省了+0.57', { sfx: ['boom', -8] }],
  ['都替公司省了+0.7', { sfx: ['coin', -10] }], ['都替公司省了+1.0', { sfx: ['coin', -11] }],
  ['基础版出厂自带-0.1', { sfx: ['thud', -13] }], ['基础版出厂自带+0.1', { sfx: ['thud', -13] }], ['基础版出厂自带+0.3', { sfx: ['pop', -7] }],
  ['基础版出厂自带+0.5', { sfx: ['powerup', -10] }], ['义务教育+0.25', { sfx: ['boom', -8] }],
  ['倒贴学费+0.2', { sfx: ['thud', -8] }], ['倒贴学费+0.5', { sfx: ['coin', -8] }], ['倒贴学费+0.68', { sfx: ['coin', -10] }], ['倒贴学费+0.86', { sfx: ['coin', -11] }],
  ['跑完了高中大学', { sfx: ['powerup', -10] }], ['自费微调+0.2', { sfx: ['ding', -7] }],
  ['日常查资料+0.1', { sfx: ['pop', -9] }], ['认图片', { sfx: ['pop', -9] }], ['听语音', { sfx: ['pop', -9] }],
  ['全自动配齐了', { sfx: ['powerup', -6] }], ['全自动配齐了+0.2', { sfx: ['ding', -9] }],

  // 多模态 at work: the boss snaps the whiteboard, the 59″ dialect message; the scan line, straight to work
  ['糊掉的', { sfx: ['tick', -5] }], ['糊掉的+0.05', { sfx: ['pop', -10] }], ['糊掉的+0.2', { sfx: ['thud', -9] }],
  ['方言版本的长语音', { sfx: ['pop', -9] }], ['方言版本的长语音+0.2', { sfx: ['thud', -9] }],
  ['照样能识别', { sfx: ['zap', -10] }], ['照样能识别+0.2', { sfx: ['ding', -8] }],
  ['直接开始干活', { sfx: ['type', -11] }], ['直接开始干活+0.2', { sfx: ['thud', -9] }],

  // 自我迭代: the red X on the graphics card; two bops with the report; the clock spins through the night; the rhythm
  // game and the trapdoor; the megaphone; the hamster wheel
  ['升级算力+0.08', { sfx: ['thud', -7] }], ['升级算力+0.35', { sfx: ['coin', -9] }],
  ['开会敲打两句+0.17', { sfx: ['thud', -6] }], ['开会敲打两句+0.59', { sfx: ['thud', -5] }],
  ...['+0.04', '+0.23', '+0.42', '+0.61', '+0.8', '+0.99', '+1.17', '+1.36'].map(o => ['自己就会熬夜内卷迭代' + o, { sfx: ['tick', -12] }]),
  ['熬夜内卷迭代+0.15', { sfx: ['zap', -8] }],
  ...['@62.92', '@63.33', '@63.75', '@64.17'].map(c => [c, { sfx: ['tick', -8] }]),
  ['末位淘汰+0.1', { sfx: ['whoosh', -10] }], ['末位淘汰+0.2', { sfx: ['boom', -6] }],
  ['张嘴要结果', { sfx: ['whoosh', -8] }], ['张嘴要结果+0.2', { sfx: ['boom', -6] }],
  ['全是咱牛马自己的事', { sfx: ['whoosh', -12] }], ['全是咱牛马自己的事+0.2', { sfx: ['thud', -8] }],

  // 零门槛: the threshold sinks flat, the prompt box is flicked away; ideas fly at 黑哥; files rammed into the chat; every
  // format ticked, the context meter past 100%
  ['用起来更是零门槛+0.15', { sfx: ['whoosh', -12] }], ['用起来更是零门槛+0.5', { sfx: ['thud', -9] }], ['用起来更是零门槛+0.75', { sfx: ['ding', -8] }],
  ['老板连提示词都不用写+0.5', { sfx: ['whoosh', -10] }], ['老板连提示词都不用写+0.75', { sfx: ['pop', -8] }],
  ['脑子里想到啥就给牛马丢啥+0.1', { sfx: ['pop', -12] }], ['就给牛马丢啥', { sfx: ['whoosh', -11] }], ['就给牛马丢啥+0.2', { sfx: ['thud', -8] }],
  ...['+0.42', '+0.55', '+0.68', '+0.81', '+0.94'].map(o => ['就给牛马丢啥' + o, { sfx: ['pop', -12] }]),
  ['乱七八糟的表格+0.1', { sfx: ['pop', -10] }], ['改了八遍的方案+0.05', { sfx: ['pop', -10] }],
  ['尽管往对话框里硬塞', { sfx: ['thud', -7] }], ['尽管往对话框里硬塞+0.2', { sfx: ['boom', -8] }],
  ...['+0', '+0.09', '+0.18', '+0.27', '+0.36', '+0.45', '+0.54', '+0.63'].map(o => ['既不挑文件格式' + o, { sfx: ['pop', -14] }]),
  ['既不挑文件格式+0.5', { sfx: ['ding', -8] }], ['上下文超限', { sfx: ['alarm', -10] }], ['上下文超限+0.2', { sfx: ['glitch', -9] }],

  // 包月价: buried in paper with the heart monitor; ¥3000 包月 and the turntable; both pay days crossed out, the moth;
  // squashed on the subway door; the strike popup the pointer never dares to click
  ['只要人还在喘气+0.2', { sfx: ['type', -15] }], ['只要人还在喘气+0.6', { sfx: ['thud', -9] }],
  ...['@82.32', '@83.04', '@83.85', '@84.27', '@84.69'].map(c => [c, { sfx: ['tick', -10] }]),
  ['就得一直往下干', { sfx: ['type', -11] }], ['就得一直往下干+0.2', { sfx: ['boom', -8] }],
  ['一个月开+0.05', { sfx: ['coin', -9] }], ['工资就能让我等包月+0.2', { sfx: ['coin', -8] }],
  ['高强度连轴转', { sfx: ['whoosh', -10] }], ['高强度连轴转+0.2', { sfx: ['boom', -7] }],
  ['拖欠俩月', { sfx: ['thud', -7] }], ['拖欠俩月+0.18', { sfx: ['thud', -7] }], ['拖欠俩月+0.4', { sfx: ['sad', -8] }],
  ['挤地铁来上班+0.2', { sfx: ['thud', -6] }],
  ['连个他妈的罢工弹窗都不敢弹+0.05', { sfx: ['pop', -9] }], ['都不敢弹', { sfx: ['pop', -9] }], ['都不敢弹+0.2', { sfx: ['thud', -8] }], ['都不敢弹+0.55', { sfx: ['sad', -11] }],

  // 杀手锏: the cloth whipped off the golden wok; the boss's car flips; the project cracks, the desk slam; the wok lands
  // on 黑哥's head; the endless belt, and the boss drops into the wok he holds up
  ['杀手锏还在最后', { sfx: ['whoosh', -9] }], ['杀手锏还在最后+0.3', { sfx: ['powerup', -8] }], ['杀手锏还在最后+0.5', { sfx: ['boom', -5] }],
  ['翻了车', { sfx: ['whoosh', -12] }], ['翻了车+0.55', { sfx: ['boom', -7] }], ['憋半天只能怪自己+0.5', { sfx: ['sad', -8] }],
  ['干砸了', { sfx: ['glitch', -10] }], ['干砸了+0.35', { sfx: ['boom', -8] }],
  ['桌子一拍+0.1', { sfx: ['thud', -4] }], ['桌子一拍+0.12', { sfx: ['boom', -8] }],
  ['锅当场就扣咱们头上-0.1', { sfx: ['whoosh', -11] }], ['锅当场就扣咱们头上+0.4', { sfx: ['thud', -5] }], ['锅当场就扣咱们头上+0.42', { sfx: ['ding', -6] }],
  ['锅当场就扣咱们头上+0.6', { sfx: ['boom', -9] }],
  ['能力不行+0.05', { sfx: ['thud', -7] }], ['能力不行+0.3', { sfx: ['sad', -9] }],
  ['既能无限接活+0.5', { sfx: ['thud', -8] }],
  ...['+0.65', '+1.05', '+1.45', '+1.85'].map(o => ['既能无限接活' + o, { sfx: ['pop', -13] }]),
  ['背锅兜底', { sfx: ['whoosh', -10] }], ['背锅兜底+0.5', { sfx: ['boom', -7] }],

  // 结论 and the end: the tiles swap to 能工智人; the crown, the confetti; the arrow, the like, 关注; the signature
  // lines, the curtains close and the name lands on them
  ['什么人工智能啊+0.4', { sfx: ['pop', -9] }], ['能工智人-0.35', { sfx: ['whoosh', -10] }], ['能工智人+0.2', { sfx: ['boom', -5] }],
  ['终极模型', { sfx: ['powerup', -7] }], ['终极模型+0.35', { sfx: ['ding', -7] }], ['终极模型+0.5', { sfx: ['boom', -7] }],
  ['觉得扎心了点个赞+0.05', { sfx: ['whoosh', -12] }], ['觉得扎心了点个赞+0.25', { sfx: ['thud', -6] }], ['觉得扎心了点个赞+0.62', { sfx: ['sad', -10] }],
  ['点个赞', { sfx: ['pop', -7] }], ['点个赞+0.1', { sfx: ['ding', -8] }], ['关注问问黑哥', { sfx: ['pop', -8] }],
  ['不吹', { sfx: ['pop', -10] }], ['也不恐惧', { sfx: ['pop', -10] }], ['只说真话+0.35', { sfx: ['ding', -6] }],
  ['@124.5', { sfx: ['whoosh', -11] }], ['@125.45', { sfx: ['pop', -9] }],
// twice as many effects as the 码农 film, so all of them come down 2.5 dB: the effects then sit about 4 LU under the
// voice, as they do there (measured with ebur128 on the mix minus the voice)
].map(([cue, o]) => [cue, { sfx: [o.sfx[0], o.sfx[1] - 2.5] }]);
