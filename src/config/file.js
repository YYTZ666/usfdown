// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2024-2026 ZUY Studio (YYTZ) and the USF Community

export const files = [
    { 
        name: "USF0.8.3F",
        description: "USF0.8.3F更新，修复了领地可能可以重叠创建的问题",
        // 这里修复：补上缺失的 changelog 键名
        changelog: [
                 "修复了领地可能可以重叠创建的问题"
                 
        ],
        contributors: [
            "USF开发团队"
        ],
        supportVersions: ["1.21.120", "1.21.130", "26.x"],
        releaseDate: "2026-11-29",
        tags: ["测试版", "1.21"],
        downloadLink: "/files/main/USF0.8.3F.zip",
        feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
        urgentUpdate: true
    },
    { 
        name: "USF0.8.2F",
        description: "USF0.8.2F更新，修复了商店系统的结构被删除后无法录入物品的问题",
        // 这里修复：补上缺失的 changelog 键名
        changelog: [
                 "1.修复了商店系统的结构被删除后无法录入物品的问题"
                 
        ],
        contributors: [
            "USF开发团队"
        ],
        supportVersions: ["1.21.120", "1.21.130", "26.x"],
        releaseDate: "2026-10-27",
        tags: ["测试版", "1.21"],
        downloadLink: "/files/main/USF0.8.2F.zip",
        feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
        urgentUpdate: true
    },
    { 
        name: "USF0.8.1C",
        description: "USF0.8.1C更新，仅仅修改了动画传送，加入了打断系统（需要开启动画传送模式）",
        // 这里修复：补上缺失的 changelog 键名
        changelog: [
                 "1.仅仅修改了动画传送，加入了打断系统（需要开启动画传送模式）"
                 
        ],
        contributors: [
            "USF开发团队"
        ],
        supportVersions: ["1.21.120", "1.21.130", "26.x"],
        releaseDate: "2026-9-26",
        tags: ["测试版", "1.21"],
        downloadLink: "/files/main/USF0.8.1C.zip",
        feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
        urgentUpdate: false
    },
    { 
        name: "USF0.8.0F",
        description: "USF0.8.0F更新，更多内容详情页查看",
        // 这里修复：补上缺失的 changelog 键名
        changelog: [
                 "1.添加公共点传送点排序和重名检测",
                 "2.添加删除传送点确认",
                 "3.添加清空留言板确认",
                 "4.视角跟踪添加越肩视角",
                 "3·本次更新默认适配1.21.120及以上的全部Minecraft版本"
        ],
        contributors: [
            "USF开发团队",
            "ice-rick"
        ],
        supportVersions: ["1.21.120", "1.21.130", "26.x"],
        releaseDate: "2026-6-25",
        tags: ["测试版", "1.21"],
        downloadLink: "/files/main/USF0.8.0F.zip",
        feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
        urgentUpdate: false
    },
    { 
        name: "USF0.7.21F",
        description: "紧急修复记分板默认值不生效的bug",
        // 这里修复：补上缺失的 changelog 键名
        changelog: [
                 "1·紧急修复记分板默认值不生效的bug",
                 "2·移除了him",
                 "3·本次更新默认适配1.21.120及以上的全部Minecraft版本"
        ],
        contributors: [
            "USF开发团队"
        ],
        supportVersions: ["1.21.120", "1.21.130", "26.x"],
        releaseDate: "2026-5-11",
        tags: ["测试版", "1.21"],
        downloadLink: "/files/main/USF0.7.21F.zip",
        feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
        urgentUpdate: true
    },
    {
         name: "USF0.7.20B",
         description: "添加记分板管理功能，修复部分bug",
         changelog:
        ["1.添加了收到转账时提示转账玩家 (GH#90)",
"2.修复了管理员创建领地不扣费的问题(GH#89)", 
"3.删除记分板默认值按钮，添加记分板管理功能（注：默认值得重新设置），改了部分错字",
"本次更新默认适配1.21.120及以上的全部Minecraft版本"],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.120", "1.21.130","26.x"],
         releaseDate: "2026-5-10",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.20B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
    {
         name: "USF0.7.19B",
         description: "修复时间获取问题",
         changelog:
        [
                 "修复了服务器获取时间错误的Bug，本次更新默认适配1.21.120及以上的全部Minecraft版本",
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.120", "1.21.130","26.x"],
         releaseDate: "2025-12-10",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.19B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
     {
         name: "USF0.7.18B",
         description: "适配1.21.130",
         changelog:
        [
                 "适配1.21.130",
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.130"],
         releaseDate: "2025-12-10",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.18B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
     {
         name: "USF0.7.17B",
         description: "适配1.21.120",
         changelog:
        [
                 "适配1.21.120",
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.120"],
         releaseDate: "2025-10-6",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.17B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.15B",
         description: "适配1.21.111",
         changelog:
        [
                 "兼容1.21.111",
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.111"],
         releaseDate: "2025-9-29",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.15B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.14C",
         description: "玩家互传加入了动画传送（默认关闭），可以在插件设置的传送设置调整",
         changelog:
        [
                 "玩家互传加入了动画传送（默认关闭），可以在插件设置的传送设置调整",
                 "兼容1.21.9x 1.21.10x"
         ],
         contributors: [
             "USF开发团队",
             "小洋骢"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93","1.21.94","1.21.100"],
         releaseDate: "2025-8-13",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.14C.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.13F",
         description: "修复bug，更多内容请查看详情",
         changelog:
        [
                 "1.修复了特殊命令knock参数异常的问题",
                 "2.新增小木斧快速建造的开关，默认关闭"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93","1.21.94","1.21.100"],
         releaseDate: "2025-8-9",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.13F.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.12S",
         description: "修复bug兼容1.21.100",
         changelog: 
        [
                 "兼容1.21.100"
        ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.100"],
         releaseDate: "2025-8-7",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.12S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.11S",
         description: "修复bug兼容1.21.9X，更多内容请查看详情",
         changelog: 
        [
                 "1.修复了进入领地改冒险无法恢复的bug",
                 "2.修复了部分刷屏的error，于此同时降低了logo分辨率，减少usf体积"
        ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93","1.21.94"],
         releaseDate: "2025-7-25",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.11S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },

        {
         name: "USF0.7.10Fix2",
         description: "修复bug更多内容请查看详情",
         changelog: [
                 "修复了视角跟踪无法使用的问题",
                 "修复因为视角跟踪报错连带游戏无法初始化，无法打开菜单的问题"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93"],
         releaseDate: "2025-7-20",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.10Fix2.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: true
     },
        {
         name: "USF0.7.9S",
         description: "修复了小木斧替换功能无法使用的bug",
         changelog: [
                 "修复了小木斧替换功能无法使用的bug" 
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93"],
         releaseDate: "2025-7-15",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.9S(可选).zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.8",
         description: "适配1.21.9x，修复了部分ui界面异常的问题，修复了小木斧无法使用的bug",
         changelog: [
                 "修复了部分ui界面异常的问题",
             "修复了小木斧无法使用的bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.90","1.21.92","1.21.93"],
         releaseDate: "2025-7-13",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/0.7.8.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: false
     },
        {
         name: "USF0.7.7",
         description: "适配1.21.90",
         changelog: [
                 "(本次更新为紧急更新)",
             "适配1.21.90"
         ],
         contributors: [
             "USF开发团队",
             "qcbby"
         ],
         supportVersions: ["1.21.90"],
         releaseDate: "2025-6-18",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.7.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: true
     },
        {
         name: "USF0.7.6CFix",
         description: "适配1.21.80，修复无法放置悬浮字的bug",
         changelog: [
                 "(本次更新为可选紧急更新)",
             "修复无法放置悬浮字的bug",
             "适配1.21.80"
         ],
         contributors: [
             "USF开发团队",
             "dyf189"
         ],
         supportVersions: ["1.21.80"],
         releaseDate: "2025-5-15",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.6CFix.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: true
     },
        {
         name: "USF0.7.5CFix",
         description: "适配1.21.80，修复了若干问题。更多信息请点击详情。",
         changelog: [
             "优化了JSON格式",
             "修复部分窗口无法打开的bug",
             "适配1.21.80"
         ],
         contributors: [
             "USF开发团队",
             "dyf189"
         ],
         supportVersions: ["1.21.80"],
         releaseDate: "2025-5-11",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.5CFix.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: true
     },
    
    {
         name: "USF0.7.4C",
         description: "修复了若干问题。更多信息请点击详情。",
         changelog: [
             "重构了部分函数以提高插件性能",
             "修复在视角跟踪下因服务器卡顿导致夜视结束后延迟生效的问题",
             "修复视角跟踪第一视角无法使用的问题",
             "修复视角跟踪自由视角无法使用的问题",
             "修复视角跟踪被跟踪玩家退出后持续报错的问题",
             "修复Sign变更检测和箱子物品变动检测功能无法使用的问题",
             "修复聊天设置，聊天对象不可用的问题",
             "修复玩家未完全进入服务器时偶尔导致的报错"
         ],
         contributors: [
             "USF开发团队",
             "XiaoXiaoYang",
             "Antonbin"
         ],
         supportVersions: ["1.21.70", "1.21.71", "1.21.72"],
         releaseDate: "2025-4-6",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.4C.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         urgentUpdate: true
     },
    
    {
         name: "USF0.7.3C",
         description: "修复了上个版本操作的问题问题。更多信息请点击详情。",
         changelog: [
             "管理界面-插件设置-其他功能新增其他模组支持选项，打开后遵循规范的模组在没有权限的领地内将无法使用模组的功能",
             "修复管理界面-性能检测的tps始终显示为20的问题"
         ],
         contributors: [
             "USF开发团队",
             "XiaoXiaoYang",
             "Antonbin"
         ],
         supportVersions: ["1.21.70", "1.21.71", "1.21.72"],
         releaseDate: "2025-4-3",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.3C.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
     },
    {
         name: "USF0.7.2C",
         description: "修复了上个版本传送功能无法正常运作的问题。更多信息请点击详情。",
         changelog: [
             "修复了上个版本传送功能无法正常运作的问题。",
         ],
         contributors: [
             "USF开发团队",
             "XiaoXiaoYang",
             "Antonbin"
         ],
         supportVersions: ["1.21.70", "1.21.71", "1.21.72"],
         releaseDate: "2025-03-30",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/USF0.7.2C.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
     },
    {
         name: "USF0.7.1C",
         description: "作者宣布停更后的第一个社区维护版本。适配1.21.70.此版本存在功能缺陷更多信息请点击详情。",
         changelog: [
             "1. 增加出入领地时的玩家游戏模式切换",
             "2. 修复了一些已知问题",
             "3. 适配1.21.70版本"
         ],
         contributors: [
             "USF开发团队",
             "XiaoXiaoYang"
         ],
         supportVersions: ["1.21.70"],
         releaseDate: "2025-03-27",
         tags: ["测试版", "1.21"],
         downloadLink: "/files/main/0.7.1C.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose",
         importantTip: "此版本传送功能存在缺陷，请使用更新版本（0.7.2C)"
     },
    {
         name: "USF0.6.35B",
         description: "适配1.21.60。",
         changelog: [
             "1. 适配1.21.60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.60"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.35B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
         
     },
     
     {
         name: "USF0.6.34B",
         description: "适配1.21.5X。",
         changelog: [
             "1. 适配1.21.5X版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.5X"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.34B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     
     {
         name: "USF0.6.33B",
         description: "适配1.21.40-1.21.42。",
         changelog: [
             "1. 适配1.21.40-1.21.42版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.40", "1.21.42"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.33B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.32B",
         description: "适配1.21.30",
         changelog: [
             "1. 适配1.21.30版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.30","1.21.31"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.32B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.31(S）",
         description: "适配1.21.31",
         changelog: [
             "1. 适配1.21.31版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.31"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.31S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.30(S)",
         description: "适配1.21.30（测试版）。修复了一些bug。",
         changelog: [
             "1. 适配1.21.30版本",
             "2. 修复了一些bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.30"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.30S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.29(B)",
         description: "适配1.21.0-.1.21.2。增加了功能，修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 增加了新功能",
             "3. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.29B.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.28(B）",
         description: "适配1.21.0-.1.21.2。修复了部分功能逻辑，修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 修复了部分功能逻辑",
             "3. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.28B.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.27(F）",
         description: "适配1.21.0-.1.21.2。修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.27F.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.26(B）",
         description: "适配1.21.0-.1.21.2。增加了新功能，修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 增加了新功能",
             "3. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.26B.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.25(B）",
         description: "适配1.21.0-.1.21.2。修复了部分功能逻辑，修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 修复了部分功能逻辑",
             "3. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.25B.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.24(F）",
         description: "适配1.21.0-.1.21.2。修复了部分功能逻辑，修复了若干bug，详细信息请查看压缩包内日志。",
         changelog: [
             "1. 适配1.21.0-1.21.2版本",
             "2. 修复了部分功能逻辑",
             "3. 修复了若干bug"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.24F.zip",
         feedbackLink: "#"
     },
     {
         name: "USF0.6.23E",
         description: "适配1.21.0-1.21.1-1.21.2",
         changelog: [
             "1. 适配1.21.0-1.21.2版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.23E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.22B",
         description: "适配1.21.0-1.21.1-1.21.2",
         changelog: [
             "1. 适配1.21.0-1.21.2版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.22B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.21B",
         description: "适配1.21.0-1.21.1-1.21.2",
         changelog: [
             "1. 适配1.21.0-1.21.2版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1", "1.21.2"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.21B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.20",
         description: "适配1.21.0-1.21.1",
         changelog: [
             "1. 适配1.21.0-1.21.1版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.20.mcpack",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.19.1",
         description: "适配1.21.0-1.21.1",
         changelog: [
             "1. 适配1.21.0-1.21.1版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.19.1.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.19",
         description: "适配1.21.0-1.21.1",
         changelog: [
             "1. 适配1.21.0-1.21.1版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0", "1.21.1"],
         tags: ["正式版", "1.21"],
         downloadLink: "/files/main/0.6.19.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.18.5-USF1.21.0正式版行为包",
         description: "适配1.21.0",
         changelog: [
             "1. 适配1.21.0版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.21.0"],
         tags: ["正式版", "1.21"],
         downloadLink: "file/main/USF1.21.0正式版行为包.mcpack",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.18.1",
         description: "适配1.20.80",
         changelog: [
             "1. 适配1.20.80版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.80"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/[指令凋灵修改（适配1.20.80）]无名氏B-0.6.18.mcpack",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.18",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0-6-18B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.17B-F",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.17B-F.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.16B",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.16B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.15B",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.15B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.14F",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.14F.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.13B",
         description: "适配1.20.50/60",
         changelog: [
             "1. 适配1.20.50/60版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.60"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.13B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.12E",
         description: "适配1.20.50/51",
         changelog: [
             "1. 适配1.20.50/51版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.51"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.12E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "USF0.6.11E",
         description: "适配1.20.50/51",
         changelog: [
             "1. 适配1.20.50/51版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.51"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.11E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.8E",
         description: "适配1.20.50/51",
         changelog: [
             "1. 适配1.20.50/51版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.50", "1.20.51"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.8E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.7E",
         description: "适配1.20.40",
         changelog: [
             "1. 适配1.20.40版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.40"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.7E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.6F",
         description: "适配1.20.30",
         changelog: [
             "1. 适配1.20.30版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.30"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.6F.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.5S",
         description: "适配1.20.30",
         changelog: [
             "1. 适配1.20.30版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.30"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.5S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.4B",
         description: "适配1.20.10/11/12",
         changelog: [
             "1. 适配1.20.10/11/12版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.10", "1.20.11", "1.20.12"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.4B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.3B",
         description: "适配1.20.10/11/12",
         changelog: [
             "1. 适配1.20.10/11/12版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.10", "1.20.11", "1.20.12"],
         tags: ["正式版", "1.20"],
         downloadLink: "/files/main/0.6.3B(修复bug) (1).zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.2F",
         description: "适配1.20.10.23/24/25(测试版)",
         changelog: [
             "1. 适配1.20.10.23/24/25版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.10.23", "1.20.10.24", "1.20.10.25"],
         tags: ["测试版", "1.20"],
         downloadLink: "/files/main/0.6.2F.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.1B",
         description: "适配1.20.10.21/22(测试版)",
         changelog: [
             "1. 适配1.20.10.21/22版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.10.21", "1.20.10.22"],
         tags: ["测试版", "1.20"],
         downloadLink: "/files/main/0.6.1.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.6.0",
         description: "适配1.20.10.21/22(测试版)",
         changelog: [
             "1. 适配1.20.10.21/22版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.20.10.21", "1.20.10.22"],
         tags: ["测试版", "1.20"],
         downloadLink: "/files/main/0.6.0.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.5.5S",
         description: "适配1.19.8x",
         changelog: [
             "1. 适配1.19.8x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.8x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.5.5S.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.5.4B",
         description: "适配1.19.7x",
         changelog: [
             "1. 适配1.19.7x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.7x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.5.4B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.5.3B",
         description: "适配1.19.7x",
         changelog: [
             "1. 适配1.19.7x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.7x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.5.3B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.5.2B",
         description: "适配1.19.7x",
         changelog: [
             "1. 适配1.19.7x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.7x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.5.2B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.5.1B",
         description: "适配1.19.7x",
         changelog: [
             "1. 适配1.19.7x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.7x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.5.1B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.4.2F",
         description: "适配1.19.6x",
         changelog: [
             "1. 适配1.19.6x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.6x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.4.2.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.4.1F",
         description: "适配1.19.6x",
         changelog: [
             "1. 适配1.19.6x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.6x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.4.1.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.3.3",
         description: "适配1.19.5x",
         changelog: [
             "1. 适配1.19.5x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.5x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.3.3E.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
     {
         name: "V1-USF0.3.2B",
         description: "适配1.19.5x",
         changelog: [
             "1. 适配1.19.5x版本"
         ],
         contributors: [
             "USF开发团队"
         ],
         supportVersions: ["1.19.5x"],
         tags: ["正式版", "1.19"],
         downloadLink: "/files/main/0.3.2B.zip",
         feedbackLink: "https://github.com/YYTZ666/usfdown/issues/new/choose"
     },
 ];
