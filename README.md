# 北航 2026 矩阵理论与应用 Ⅰ

**资料汇总与考点、往年题梳理**

[打开交互学习手册](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/) · [动画课堂](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class) · [章节知识图谱](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#map) · [考点清单](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#scope) · [59 道往年题索引](./往年题索引.md) · [资料与来源](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/source)

这份手册供北航矩阵理论课程学习与期末复习使用。网页按 [2026 年课程 PPT](./PPT/) 的四章顺序编排，复习笔记、往年试卷及部分参考解析来自 [taotaoboom/buaa-matrix-theory](https://github.com/taotaoboom/buaa-matrix-theory)。每节可直接阅读概念、推导、反例与分步解答，做题时无需来回翻课件。

## 单独学一个知识点或一道题

[逐点精讲](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film) 包含 312 个知识点、288 道讲解例题，共 3,910 步。例题包括课件与笔记中的 154 道题、67 道随堂例题和 67 道考法练习。历年真题另列，练习并不代表曾经考过。可按章节、题干、编号和学习状态查找，也可以在讲义或考点清单中直接点对应的动画。

| 想练的能力 | 动手试一试 |
| --- | --- |
| [行乘列](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/a001x2) | 固定蓝色的一行，看它与绿列配对后，答案填在哪一格。 |
| [加权正交投影](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/examway113) | 拖动看图滑杆，把纵向权重从 1 改成 3，观察切点从 (2, 2) 移到 (1, 1)。 |
| [从垂直残差推到法方程](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/a113x3) | 先写出残差与每一列的内积，再把所有条件合成一个矩阵等式。 |
| [QR 迭代求根](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/u3025) | 逐轮观察次对角元，比较对角元和特征多项式的根。 |
| [由核维数还原 Jordan 块](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/examway318) | 按层数新进入核的格子，再按列读出各块长度。 |
| [三阶 Jordan 块的指数](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#film/method416) | 看幂零部分如何向右移位，自己写出右上角的二次项并核对阶乘。 |

点击「播放」看分步板书，勾选「每步停」可以先在纸上推算。点一句讲解可定位对应板书，点「重讲」从本步开头播放。矩阵板书可切换逐格、按行、按列和对角线演示。323 条另有可拖动的图形或数值演示，「本题演示」使用题中关系或数据，「辅助示意」采用说明原理的例子。其余条目用动态公式或推理步骤讲解。

播放器按条保存观看位置，和「我会了」的自评分别统计。课后的自测关联原有的 268 道题，作答结果与讲义共用。浏览器提供本机普通话语音时可开启朗读，较长的公式和矩阵请对照板书。

## 跟着动画学一节课

[动画课堂](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class) 按原课件的编号组织四章 27 节课，另有 3 节预备知识。67 段动画包含 201 个讲解步骤和 67 道自编看图预测题。每段约 36 秒，开朗读后会等当前步骤读完。可以先看几何变化，再看公式和解题条件，最后做预测题。

| 想弄清的问题 | 打开课堂后观察什么 |
| --- | --- |
| [1.1 新运算的零向量](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/1.1/101) | 对数坐标走到 0 时，下方正数为什么回到 1 |
| [1.6 正交投影](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/1.6/113) | 候选点越过垂足时，距离平方多出的那一项怎么变 |
| [2.3 换基](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/2.3/206) | 先读输入坐标，再执行变换，最后换回输出坐标 |
| [2.4 特征方向](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/2.4/208) | 哪些方向变换前后共线，何时箭头会反向 |
| [2.5 旋转与反射](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/2.5/212) | 两种方法都能消零，辅助向量的方向为什么不同 |
| [3.8 Jordan 块](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/3.8/318) | 每一步新归零的点与块的长度有什么关系 |
| [3.9 奇异值分解](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/3.9/320) | 跟着两个标记点看单位圆经历旋转、伸缩和再旋转 |
| [4.5 盖尔圆盘](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/4.5/409) | 相似缩放如何改变半径，而不改变特征根 |
| [4.7 矩阵指数](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#class/4.7/416) | 沿三阶链走两步，理解右上角的二次项和阶乘 |

点击「播放」，可拖动时间轴、调速或勾选「本节连播」。焦点在播放器按钮与输入框之外时，空格可暂停或继续，左右方向键切换步骤。浏览器检测到本机普通话语音时才会出现「朗读」。动画进度单独记录，预测题不计分。

在动画下方的「考点精讲」逐步做自编练习。「知识与例题」可一行行展开推导，「随堂自测」与原讲义共用作答记录。真题只显示原题库已有的关联，未收录的考法不会标作真题。

## 怎么用这份手册复习

| 现在想做什么 | 建议从这里开始 | 复习到什么程度 |
| --- | --- | --- |
| 第一次学 | [预备知识](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#chapter/0) 或 [第一章第一节](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#lesson/101) | 能用自己的话解释定义里的条件，能举出不满足条件的反例 |
| 把四章串起来 | [两杯水的 30 个问题](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#case/mix/0) | 从有误差的观测求投影，写出混合矩阵，选分解，再判断长期极限 |
| 会背公式但不会选方法 | [公式与方法](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#formula) 和 [一百次幂的三种解法](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#case/power) | 面对同一矩阵，能说明何时用降幂、对角化或谱投影 |
| 检查薄弱环节 | [入门自测](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#quiz/diag)、[闭卷回忆](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#recall) 和 [错题与收藏](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#saved) | 先隐藏解答，独立推导，再根据错题回到对应段落重做 |
| 考前整卷练习 | [按年份做卷](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#exam)、[按考点练题](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#exam/topics) | 计时完成，按评分点检查计算与证明，隔天重做失分题 |

手册包含预备知识和四章共 **67 个小节、312 个知识点、288 道讲解例题、43 个互动实验、268 道随堂自测**。闭卷回忆使用上述知识点和例题，共 600 张卡。闭卷自评、客观题判分和大题自评分别记录。

## 四章考点与 2026 年课程 PPT

四份课件均为 PDF，共 590 页。点章节名称学习，点课件页数查看原资料。

| 章节 | 课程 PPT | 关键问题与考点 | 代表题 |
| --- | --- | --- | --- |
| [第一章 线性空间引论](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#chapter/1) | [140 页](./PPT/第一章矩阵理论.pdf) | 如何描述向量？检查子空间封闭性，求基、坐标与维数，用内积、正交补和投影做最佳逼近。 | [2023 年 · 幂等矩阵与直和](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#examq/23-5) |
| [第二章 线性映射与矩阵](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#chapter/2) | [101 页](./PPT/第二章线性映射与矩阵.pdf) | 如何把映射写成矩阵？逐列求基向量的像，区分换基、相似与相抵，用秩与零度检验核和像。 | [2025 年 · 基变换、核与像](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#examq/25-3) |
| [第三章 矩阵分解](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#chapter/3) | [184 页](./PPT/第三章矩阵分解.pdf) | 如何选择分解？区分满秩、LU、Cholesky、QR、Schur 与谱分解，结合最小多项式、初等因子和核维数确定 Jordan 块。 | [2024 年 · 谱分解与高次幂](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#examq/24-3-2) |
| [第四章 矩阵分析](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#chapter/4) | [165 页](./PPT/第四章矩阵分析.pdf) | 一次放大和长期变化有什么联系？求范数、谱半径和盖尔圆盘，判断幂与级数收敛，求矩阵指数和微分方程的解。 | [2025 年 · Jordan 块与矩阵指数](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#examq/25-5) |

想按原资料编号定位，可从 [课件编号索引](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/index)、[笔记正文索引](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/notes) 或 [笔记习题与解法](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/drills) 进入。遇到重号、题设有歧义或答案不一致时，可查看 [核对与勘误](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/fix)。

## 往年题梳理

网页题库按 [2023—2025 年期末考试真题与详细解析](./buaa-matrix-theory/2023-2025矩阵理论期末考试真题%2B详细解析.pdf) 的可见题号整理。每道题按主要考点归入一章，题内小问保留，跨章关联不重复计数。下表章节列为题数。

| 年份 | 第一章 | 第二章 | 第三章 | 第四章 | 合计 | 可见分值 | 建议重点练习 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| [2023 年](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#exam/2023) | 3 | 4 | 7 | 7 | 21 | 86 | QR、Jordan 标准形、直和证明、矩阵指数求导 |
| [2024 年](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#exam/2024) | 6 | 3 | 5 | 9 | 23 | 81 | 解空间的交、表示矩阵、谱分解、Neumann 级数 |
| [2025 年](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#exam/2025) | 5 | 3 | 5 | 2 | 15 | 100 | 核与像、最小多项式、盖尔圆盘、正规矩阵谱分解 |
| 合计 | 14 | 10 | 17 | 18 | **59** | **267** | [逐题查看原页、解析与关联小节](./往年题索引.md) |

2023 年可见题目数量少于题头标注，2024 年解答题题头分值与逐题分值不一致。网页按实际可见试题及逐题分值统计。三套题可用于查漏补缺，考试范围和分值以本学期课程通知为准。

## 资料汇总与出处

- [2026 年课程 PPT](./PPT/) 来自北航《矩阵理论与应用 Ⅰ》课程。第一章第 2、3 页的班级入群信息已从公开版移除，后续页码保持不变。
- [矩阵理论复习笔记 1—4 章](./buaa-matrix-theory/矩阵理论复习笔记1-4章.pdf) 和 [可编辑 LaTeX 源文件](./buaa-matrix-theory/笔记可编辑Latex.zip) 可供对照学习。
- [2025 年另一份期末试卷与答案](./buaa-matrix-theory/2025矩阵理论期末试卷%2B答案.pdf) 和 [2017—2021 年历史试题](./buaa-matrix-theory/2017-2021期末考试真题.pdf) 供额外练习，未计入上表的 59 题。
- [考试大纲](./buaa-matrix-theory/%5B考试大纲%5D矩阵理论与应用%20I.pdf) 和 [2025 届复习重点](./buaa-matrix-theory/2025届矩阵理论复习重点.png) 供参考。

感谢 [taotaoboom/buaa-matrix-theory](https://github.com/taotaoboom/buaa-matrix-theory) 整理并分享笔记、试题及配套资料。[版本与文件说明](./buaa-matrix-theory/) 记录了各文件出处。网页中的串讲、互动实验、补充例题和自测为本项目整理编写。原资料的署名与权利归相应作者及权利人所有。

## 离线使用与学习记录

打开 [资料与来源](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/source) 点击「下载离线版」，或下载仓库内的 [单文件 HTML](./offline/矩阵理论·交互学习手册.html)。用浏览器打开即可学习。四章课件、复习笔记与三年真题解析已内嵌，另列的补充资料可从仓库下载。

答题记录、笔记、收藏和阅读位置保存在当前浏览器。切换设备、从其他网址迁入或改用离线版时，先在原页面的「学习记录」中导出备份，再在新页面导入。打开网页不会把个人进度提交到 GitHub。
