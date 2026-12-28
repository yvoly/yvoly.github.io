---
title: Ubuntu
slug: 73327333-4d09-45bc-b340-c49f7611b50f
description:
date: 2026-12-08
lastmod:
categories:
  - 备份
tags:
  - Ubuntu
  - Linux
image:
math:
license:
comments: true
draft: true
build:
  list: always
---
## 安装[参考教程](https://www.bilibili.com/video/BV1wYM36fESW/)
- 1. 重启电脑，logo刚出来的时候，连续按 F2，进入BIOS/UEFI设置界面，关掉secure boot
- 下载[Ubuntu](https://cn.ubuntu.com/download)。
- 分区128MB，把- [grub2-filemanager](https://github.com/a1ive/grub2-filemanager/releases/tag/latest)解压的其中三个文件改名之后放入新分区的EFI/boot/里。
- 用[DiskGenius](https://www.diskgenius.cn/download.php)设置BIOS启动项，设置启动文件，下一次从该项启动，保存当前设置。
- 重启电脑。
- 找到下载的Ubuntu镜像，安装。
- 重启，LOGO出来狂按 F12 进BIOS