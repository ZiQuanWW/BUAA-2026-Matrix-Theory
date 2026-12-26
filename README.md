# 北航 2026 矩阵理论与应用 Ⅰ

**资料汇总与考点、往年题梳理**

[打开交互学习手册](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/) · [章节知识图谱](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#map) · [考点清单](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#scope) · [59 道往年题索引](./往年题索引.md) · [资料与来源](https://ziquanww.github.io/BUAA-2026-Matrix-Theory/#library/source)

这份手册供北航矩阵理论课程学习与期末复习使用。网页按 [2026 年课程 PPT](./PPT/) 的四章顺序编排，复习笔记、往年试卷及部分参考解析来自 [taotaoboom/buaa-matrix-theory](https://github.com/taotaoboom/buaa-matrix-theory)。每节可直接阅读概念、推导、反例与分步解答，做题时无需来回翻课件。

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
