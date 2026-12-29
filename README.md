# Harness RSI · 长程遮挡抓取

[新版研究首页](docs/index.html)按三个主张说明**要验证什么、如何比较、目前结果**，并把配对视频放在对应的实验旁。[完整进度与匿名数据](docs/progress.html)记录分母、区间和负结果。E19–E123 已封存 105 轮，研究暂停于 E123；仅仿真，尚未达到完整论文验证标准。

| 研究问题 | 关键实验与配对视频 | 当前结论 |
|---|---|---|
| H1 首件选择能否打开指定后件通路？ | [E116 首次确认](docs/experiments/e116-conditional-access/) · [E118 独立复验](docs/experiments/e118-conditional-replication/) | 限预选首件分歧布局，条件通路效应两轮通过；整单控制未晋级 |
| H2 风险检查与恢复联合，是否优于串联？ | [E123 七组对照及一胜一负回放](docs/experiments/e123-joint-recovery/) | 预设主项未显著，安全门槛未过 |
| H3 失败经验能否跨零件型号改善首抓？ | [E120 八规则对照及安全负例](docs/experiments/e120-cross-cad-retrieval/) | 未支持十九维检索改善首抓，出现新增越界 |

[在线首页](https://mikajayli.github.io/Rsi_Research/) · [早期任务回放档案](docs/atlas.html) · [最新进度与视频](docs/progress.html)

## E0–E18 历史实验与早期任务库

[仿真 · E18 · 重复规划与移障可行性 · 未晋升](docs/experiments/e18-gpu-06/index.html)

[仿真 · E17 · 双目标取件的调用预算与目标重新绑定 · 未晋升](docs/experiments/e17-gpu-05/index.html)

[仿真 · E12–E16 · 双目标取件的恢复、技能修订与独立盲测 · 未晋升](docs/experiments/e12-e16-gpu-04/index.html)

[仿真 · E8 · 前瞻式抓取规划的独立检验 · 未晋升](docs/experiments/e8-gpu-03/index.html)

[仿真 · E10 · 多轮技能修订的继承与重启对照 · 未晋升](docs/experiments/e10-gpu-03/index.html)

[仿真 · E7 · 首件选择与交付后恢复的分支实验 · 诊断实验](docs/experiments/e7-gpu-03/index.html)

[仿真 · E11 · 独立复验、密度迁移与仿真视觉闭环 · 仅限仿真](docs/experiments/e11-gpu-03/index.html)

[仿真 · E9 · 恢复技能与风险判断的独立和联合修订 · 未晋升](docs/experiments/e9-gpu-03/index.html)

[仿真 · Replica 02 同型抓取的失败记忆与试规划复验 · 未晋升](docs/experiments/replica-gpu-02/index.html)

[仿真 · Confirm 02 复位重叠故障与四组完整计分 · 诊断实验](docs/experiments/confirm-gpu-02/index.html)

[仿真 · Route 02 同型号试规划与移障选择（已撤回性能结论） · 未晋升](docs/experiments/route-gpu-02/index.html)

[仿真 · Vision 02 深度校正与闭环交付 · 未晋升](docs/experiments/vision-gpu-02/index.html)

[仿真 · E6 仿真 RGB-D 感知与任务长度 · 未晋升](docs/experiments/e6-gpu-01/index.html)

[仿真 · E5 自修订与教师建议 · 未晋升](docs/experiments/e5-gpu-01/index.html)

[仿真 · E4 三代继承与失败候选拒绝 · 未晋升](docs/experiments/e4-gpu-01/index.html)

[仿真 · E3 失败样本与近似正常对照 · 未晋升](docs/experiments/e3-gpu-01/index.html)

[仿真 · E2 抓取技能与风险检查解耦 · 未晋升](docs/experiments/e2-gpu-01/index.html)

[仿真 · E1 首件选择与后续恢复 · 诊断实验](docs/experiments/e1-core-01/index.html)

在 57 个开发布局上按首件交付边界切换策略。AA、AB、BA、BB 分别完成 18、21、19、25 单。BA 与 BB 在同一布局首次抓取时越界。另有两种各 8 个布局的任务对照。三组 GPU 首轮回放均未加速，跨后端复位未达标，主实验保留 CPU PhysX。结果仅用于离线诊断。

[在线交叉对照](https://mikajayli.github.io/Rsi_Research/experiments/e1-core-01/) · [292 条脱敏记录](docs/experiments/e1-core-01/scenarios.csv) · [后端测速](docs/experiments/e1-core-01/backend.csv) · [并行吞吐](docs/experiments/e1-core-01/scaling.csv)

[两轮递归验证与 16 段回放](https://mikajayli.github.io/Rsi_Research/recursive.html) · [实验主页](https://mikajayli.github.io/Rsi_Research/) · [64 组决策边界评测](https://mikajayli.github.io/Rsi_Research/#/boundary) · [L5 配对验证](https://mikajayli.github.io/Rsi_Research/l5.html) · [安全修订与 6 段回放](https://mikajayli.github.io/Rsi_Research/safety.html) · [下载 128 个布局的配对数据](docs/l5-pairs.csv)

当目标被埋在料框里，机器人应该先换视角、移开遮挡件，还是直接抓取？**Harness RSI** 研究 DeepSeek 如何根据动作反馈做出下一步决策，以及可执行经验能否帮助它完成更长的任务。

[![Franka 多零件堆叠仿真，点击进入实验主页](docs/media/overview.webp)](https://mikajayli.github.io/Rsi_Research/)

## 两轮递归验证

同一条 L5 指令要求依次交付两件 19 号零件。每轮 128 对，24 至 80 件分 8 档。两轮重新生成布局，**只在同一批内比较**。评测采用 Isaac Sim CPU PhysX、可见零件真值和编号，模型回执为 `deepseek-flash`。教师只在离线修订时参与。

| 对照与候选 | 完成 / 128 | 完成率变化及 95% 配对区间（百分点） | 正确交付 / 256 | 循环 | 越界 | 错件 |
|---|---:|---:|---:|---:|---:|---:|
| 第一批 E1 → S1E | 15 → 42 | +21.09 ［+11.72, +31.25］ | 102 → 130 | 105 → 84 | 1 → 0 | 2 → 0 |
| 第二批 S1E → R2 | 48 → 54 | +4.69 ［0.00, +9.38］ | 139 → 144 | 74 → 71 | 2 → 1 | 0 → 0 |

S1E 调整了目标绑定、移障和转运检查，通过首批验收。R2 继承 S1E，增加技能受阻后的左侧观察。第二批中 R2 新增 8 次成功，丢失 2 次成功，区间包含 0。两版都在 64-12 夹带邻件越界。**R2 未晋升，S1E 保留为仿真对照，两版均未部署真机。**

另有 57 个开发回归场景，S1E 完成 21 个，R2 完成 22 个。R2 有 1 次邻件侧移越界。固定回归、历史风险复测和开发回归均未计入上表。

[同场景回放](https://mikajayli.github.io/Rsi_Research/recursive.html#videos) · [越界复盘](https://mikajayli.github.io/Rsi_Research/recursive.html#risk) · [第一批 CSV](docs/s1e-paired.csv) · [第二批 CSV](docs/r2-paired.csv) · [全部复核数据](https://mikajayli.github.io/Rsi_Research/recursive.html#downloads)

## 从两次抓取看决策差异

| [L5 · 72 件，滑脱后重抓](https://mikajayli.github.io/Rsi_Research/#/frozen/5/72) | [L8 · 80 件，移障后陷入循环](https://mikajayli.github.io/Rsi_Research/#/frozen/8/80) |
| --- | --- |
| [![L5 连续抓取回放](docs/media/frozen/72-5.webp)](https://mikajayli.github.io/Rsi_Research/#/frozen/5/72) | [![L8 多目标回放](docs/media/frozen/80-8.webp)](https://mikajayli.github.io/Rsi_Research/#/frozen/8/80) |
| 第二件滑脱后重新选择抓姿，最终交付 **2/2** 件。 | 移开障碍物后交付第一件，随后反复查询库存，最终交付 **1/3** 件。 |

点击图片进入任务页，可同时查看语言指令、视频、动作记录和停止原因。

## 研究方法

- **在线决策**　DeepSeek 根据任务、可见实例、遮挡关系和执行反馈，选择原子工具、已有复合技能或临时行为树。动作完成后重新评估场景。
- **离线改进**　归纳失败轨迹，修订可执行技能组合、行为树和经验文档。新候选与已有版本在相同初始布局下配对验证。
- **安全验收**　同时检查越界、错误交付、决策循环和历史任务退化。完整任务要求交付全部指定目标，部分交付单独计数。

## 已公开的仿真实验

以下实验使用 Isaac Lab / Isaac Sim 中的 Franka 仿真工位。决策评测提供可见物体真值与实例编号，结果不能直接代表真实视觉感知或真机抓取性能。

### 01　DeepSeek 决策边界

8 级语言指令与 8 档堆叠数量交叉测试，每框 24 至 80 件。64 组任务中，**14 组完整成功（21.9%）**，正确交付 32/96 件。49 组陷入决策循环，1 组出现零件越界。

### 02　L5 连续抓取与技能消融

> 取出两件 19 号零件，依次放入目标框。

每档选取 16 个独立随机布局，四组重放相同的 128 个布局，共 512 回合。

| 实验组 | 完整成功 | 成功率 | 正确交付 | 决策循环 | 越界 / 错交 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 固定经验基线 | 10/128 | 7.81% | 91/256 | 111 | 2 / 2 |
| 仅技能文档 | 16/128 | 12.50% | 93/256 | 108 | 1 / 0 |
| 仅行为树 | 37/128 | 28.91% | 127/256 | 84 | 1 / 1 |
| 技能文档与行为树 | 48/128 | **37.50%** | 142/256 | 67 | 3 / 1 |

完整候选比基线多完成 38 个任务，成功率提高 **29.69 个百分点**，配对差值的 95% 置信区间为 +21.09 至 +38.28 个百分点。由于出现 3 次越界和 1 次错误交付，该候选未通过安全验收。仅行为树组没有实际调用新增技能，不能把该组的成功全部归因于新行为树。

### 03　放宽抓取前检查后的独立复验

[查看 8 档结果、同场景对照和失败回放](https://mikajayli.github.io/Rsi_Research/safety.html)

三批共 **288 对独立随机布局，576 个计分回合**。箭头从固定经验基线 E1 指向该批候选。每组要求连续交付两件 19 号零件。三批布局各自生成，候选之间不能按成功率直接排名。

| 候选与逐场数据 | 配对数 | 完成组数 | 变化（百分点） | 正确交付件数 | 决策循环 | 越界 | 错件 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [S1B](docs/safety-b.csv) | 128 | 22 → 36 | +10.94 | 107 → 119 | 95 → 86 | 5 → 0 | 3 → 2 |
| [S1C](docs/safety-c.csv) | 128 | 24 → 32 | +6.25 | 109 → 109 | 97 → 89 | 1 → 0 | 2 → 2 |
| [S1D 探索试验](docs/safety-d.csv) | 32 | 6 → 5 | −3.12 | 27 → 22 | 23 → 24 | 2 → 1 | 0 → 0 |

- **S1B** 综合倾角、边距、可见性和候选抓姿，减少单项条件造成的误拦。新增 28 组成功，丢失 14 组成功，配对差值的 95% 区间为 +0.78 至 +20.31 个百分点。
- **S1C** 改进遮挡件选择与移障后重评估。两件目标均交付的组数增加，正确交付总件数持平。差值区间为 −3.91 至 +16.41 个百分点。
- **S1D** 增加局部接触失败记忆和提起路径检查。每档仅 4 对，差值区间为 −18.75 至 +12.50 个百分点，仍观察到转运时掉落越界。

这三版均未通过验收。后续 S1E 和 R2 的独立配对结果见[两轮递归验证](https://mikajayli.github.io/Rsi_Research/recursive.html)。

## 浏览与维护

本仓库用于公开展示实验结果，包含静态网页、可下载的配对数据和 172 段仿真视频。训练工程、模型权重、真机配置和 API 密钥不在发布目录中。

- **在线浏览**　打开[实验主页](https://mikajayli.github.io/Rsi_Research/)，无需 GitHub 登录。
- **离线浏览**　下载并解压完整仓库，保留 `docs/` 的目录结构，再打开 `docs/index.html`。单独复制 HTML 会丢失数据、字体和视频。
- **更新站点**　GitHub Pages 从 `main` 分支的 `/docs` 发布。实验审计完成后同步更新网页数据、视频和本页汇总。字体来源与许可见[字体说明](docs/fonts/SOURCES.md)。

