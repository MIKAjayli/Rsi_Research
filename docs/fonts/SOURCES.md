# 任务图谱网站用字

本网站使用小米 MiSans 字体显示中文，英文字母使用 Inter，阿拉伯数字使用 JetBrains Mono。字体直接随网站加载，离线打开时无须安装，也无须连接字体服务。引用 `fonts/fonts.css` 后可继承默认字体或使用 `var(--atlas-font)`。

## MiSans

Copyright © 2020-2025 Beijing Xiaomi Mobile Software Co.,Ltd. All Rights Reserved.

从[小米官方下载页](https://hyperos.mi.com/font/download)的 [MiSans 字体包](https://hyperos.mi.com/font-download/MiSans.zip)使用 `MiSans/woff2/` 下的 Regular、Medium、Semibold 和 Bold 原版文件，保留完整字形。页面字重依次映射为 400、500、600 和 700。

随站点保留[小米字体许可原文](MiSans-License.pdf)及版权声明。移植站点时请保留页脚中的使用说明、许可和版权信息，勿二次改造或单独分发字体。可对照[官方协议](https://hyperos.mi.com/font-download/MiSans字体知识产权许可协议.pdf)第 2 节。

## Inter 和 JetBrains Mono

两种字体均来自 [Google Fonts 样式表](https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap)提供的拉丁字符集可变字体。CSS 的字符范围控制数字分配，字体文件原样保留。

- [Inter v21 WOFF2](https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2) 覆盖字重 100–900。[随附许可](OFL-inter.txt)来自 [Google Fonts 的 Inter 目录](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt)。
- [JetBrains Mono v24 WOFF2](https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbV2o-flEEny0FZhsfKu5WU4xD7OwE.woff2) 覆盖字重 100–800。[随附许可](OFL-jetbrainsmono.txt)来自 [Google Fonts 的 JetBrains Mono 目录](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/OFL.txt)。
