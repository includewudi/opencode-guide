import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'OpenCode 终极指南',
  description: 'AI 编程工作流从入门到精通 — OpenCode + Oh My OpenCode 生态完整教程',

  base: '/opencode-guide/',

  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/opencode-guide/logo.svg' }],
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '教程', link: '/chapters/01-what-is-opencode' },
      { text: 'GitHub', link: 'https://github.com/includewudi/opencode-guide' },
    ],

    sidebar: [
      {
        text: '教程',
        items: [
          { text: '01 — OpenCode 是什么', link: '/chapters/01-what-is-opencode' },
          { text: '02 — 安装与配置', link: '/chapters/02-install-and-config' },
          { text: '03 — Oh My OpenCode', link: '/chapters/03-oh-my-opencode' },
          { text: '04 — Skill 生态详解', link: '/chapters/04-skills-ecosystem' },
          { text: '05 — 模型策略', link: '/chapters/05-model-strategy' },
          { text: '06 — 实战工作流', link: '/chapters/06-workflow' },
          { text: '07 — 项目推荐清单', link: '/chapters/07-recommended-projects' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/includewudi/opencode-guide' },
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详情',
                resetButtonTitle: '清除查询',
                backButtonTitle: '返回搜索',
                noResultsText: '未找到相关内容',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },

    footer: {
      message: '基于 MIT 协议发布',
      copyright: 'Copyright © 2026 includewudi',
    },

    outlineTitle: '本页目录',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最近更新于',
    },
  },
})
