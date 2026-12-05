---
title: "文章标题"
description: "文章摘要"
date: 2026-01-01
categories:
    - Technology
tags:
    - Hugo
image: cover.jpg
---
```
hugo-stack-starter/
├── .github/workflows/deploy.yml   # GitHub Actions 自动部署
├── assets/
│   └── scss/
│       ├── custom.scss            # 颜色变量、全局样式
│       └── partials/custom-components/
│           ├── _code.scss         # 代码块样式
│           ├── _footer.scss       # Footer 运行时长
│           ├── _homepage-grid.scss # 首页网格布局
│           ├── _mobile-menu.scss  # 移动端导航
│           ├── _timeline.scss     # 时间线 Shortcode
│           └── _title.scss        # 标题分割线 Shortcode
├── config/_default/               # 所有配置文件
├── content/
│   ├── post/                      # 博客文章
│   ├── archives/                  # 归档页
│   ├── search/                    # 搜索页
│   └── stats/                     # 统计页
├── layouts/
│   ├── _default/stats.html        # Stats 统计页布局
│   ├── _partials/
│   │   ├── footer/footer.html     # 运行时长 Footer
│   │   └── sidebar/left.html      # 侧边栏（含移动端导航）
│   └── shortcodes/                # 自定义 Shortcodes
└── i18n/                          # 中英文翻译
```