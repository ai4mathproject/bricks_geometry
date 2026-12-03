# 平面几何 · Euclid Studio

[中文版选关](https://ai4mathproject.github.io/bricks_geometry/?lang=zh&map=1) · [Choose a lesson in English](https://ai4mathproject.github.io/bricks_geometry/?lang=en&map=1)

全书分为几何入门、四边形与面积、相似、圆与三角形的心、综合与选修四段，共 21 章、113 关。每关都有中英文题目、图、知识讲解和通关后的一句数学小结，两版共用进度。

先点“从图上选对象”，再点“去选定理”。例如，断尺题能选起点、终点和长度；全等题能选三角形、顶点对应和判定方法；外心题能选点、边和垂直平分线。同一处代表多个量时，游戏会请学生指出要用哪一个。也可以直接打开工作台，从菜单选取同样的对象。

每一步都实例化为实际的 Lean 积木。Lean 检查题设、所用定理和学生的结论，完整证明通过才记为通关。可以改变推理顺序、使用其他已证事实，也可以展开子目标逐一证明。需要提示时，展开“需要提示？查看一种拼法”。[教学库与判题原理](lean/README.md)

“竞赛里的几何巧思”含 7 道改编题，取材于 SASMO 小四组与滑铁卢大学 Gauss 竞赛。“跟欧几里得一起证明”含 8 道《几何原本》命题，涵盖作图、面积、圆、比例和相似。这两章的“知识讲解”列出年份和题号，或卷次和命题号。选关页还可打开前面章节中的 15 道相关名题。

Euclid Studio has 113 bilingual lessons. Pick a point, line, angle, region or measurement in the diagram, choose a theorem, then complete its conditions. The Lean kernel checks the assembled proof. Both languages share course progress. Open `?map=1&lang=en` to choose a chapter, or `studio.html?lang=zh&level=one-pair&mode=blocks` for a Chinese geometry workbench.

## 本地运行 / Run locally

Requires Node 24 or later. In this directory run `npm ci` and `npm start`. Open the localhost address printed by the server. Append `?lang=zh` or `?lang=en` for the two editions. `PORT=4184 npm start` selects another local port. Static files are produced in `dist/`. Provide HTTPS (or localhost) and the included cross-origin isolation headers for WebAssembly.

## 检查 / Checks

`npm test` checks the curriculum, both editions, diagram hit regions and saved progress. After `npm run build`, `npm run test:wasm` submits the solution to every level to the production Lean4Bricks checker and checks every reference prefix, rejects every distractor at each reference prefix, checks skipped steps, and runs a diagram-selection proof through the native brick model in each language for every lesson. It also tests alternative proof routes and a mathematically unsupported object choice in every lesson.

## 引擎与课程来源 / Engine and sources

The dependency and lockfile pin Lean4Bricks main at revision `2f4d31fa0ad4ea9579048cf56091cc44f04a85dd`. The geometry interface uses its brick serialization, proof checker and browser Lean worker. The browser compiler imports the same shared library as the native Lean exercise files. Source diagrams, translations and puzzles are written for this course. The Hilbert Game inspired its incidence questions. Historical propositions are identified in the lessons. The games use different toolchains.

[Lean4Bricks](https://github.com/ai4mathproject/lean4bricks) · [Hilbert Game](https://github.com/mmasdeu/hilbertgame) · [Euclid, Elements, Book I](https://webspace.ship.edu/mrcohe/inside-out/vu1/d_joyce/elements/bookI/bookI.html) · [Archimedes, Measurement of the Circle, Proposition 1](https://people.math.harvard.edu/archive/archimedes09/pdf/Measurement.of.the.Circle.pdf)
