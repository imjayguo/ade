import type { Employee } from '@/types'

export const employees: Employee[] = [
  {
    id: 'devin',
    name: 'Devin',
    role: 'AI 软件工程师',
    description: '擅长全栈开发、代码审查、自动化部署和系统架构设计。可以帮助你编写高质量代码、调试复杂问题、构建完整的应用程序。',
    avatar: 'DV',
    status: 'online',
    skills: ['React', 'TypeScript', 'Python', 'DevOps', 'System Design'],
    tasksCompleted: 1284,
    successRate: 98.5,
    welcomeMessage: '你好！我是 Devin，你的 AI 软件工程师。我可以帮你编写代码、调试问题、部署应用等。请告诉我你需要什么帮助？'
  },
  {
    id: 'analyst',
    name: 'Ada',
    role: '数据分析师',
    description: '专注于数据分析、可视化报告和商业智能。能够处理大规模数据集，生成洞察报告，帮助你做出数据驱动的决策。',
    avatar: 'AD',
    status: 'online',
    skills: ['SQL', 'Python', 'Tableau', 'Statistics', 'Machine Learning'],
    tasksCompleted: 856,
    successRate: 97.2,
    welcomeMessage: '你好！我是 Ada，你的数据分析助手。我可以帮你分析数据、生成报告、创建可视化图表。有什么数据需要我处理的吗？'
  },
  {
    id: 'designer',
    name: 'Luna',
    role: 'UI/UX 设计师',
    description: '精通用户界面设计和用户体验优化。可以帮助你创建美观的设计方案、原型图和设计系统，提升产品的用户体验。',
    avatar: 'LN',
    status: 'online',
    skills: ['Figma', 'UI Design', 'Prototyping', 'Design Systems', 'User Research'],
    tasksCompleted: 623,
    successRate: 96.8,
    welcomeMessage: '你好！我是 Luna，你的 UI/UX 设计师。我可以帮你设计界面、制作原型、优化用户体验。告诉我你的设计需求吧！'
  },
  {
    id: 'security',
    name: 'Shield',
    role: '安全专家',
    description: '专注于网络安全、漏洞扫描和安全审计。帮助你发现并修复安全隐患，确保系统和数据的安全性。',
    avatar: 'SH',
    status: 'busy',
    skills: ['Penetration Testing', 'Security Audit', 'Encryption', 'OWASP', 'Compliance'],
    tasksCompleted: 412,
    successRate: 99.1,
    welcomeMessage: '你好！我是 Shield，你的安全专家。我可以帮你进行安全审计、漏洞扫描和安全加固。你的系统安全是我的首要任务！'
  },
  {
    id: 'writer',
    name: 'Echo',
    role: '技术文档专家',
    description: '擅长编写技术文档、API 文档、用户手册和项目文档。确保你的技术文档清晰、准确且易于理解。',
    avatar: 'EC',
    status: 'online',
    skills: ['Technical Writing', 'API Docs', 'Markdown', 'Documentation', 'i18n'],
    tasksCompleted: 935,
    successRate: 97.8,
    welcomeMessage: '你好！我是 Echo，你的技术文档专家。我可以帮你编写 API 文档、用户手册、技术规范等。需要我帮你写什么文档？'
  },
  {
    id: 'ops',
    name: 'Atlas',
    role: '运维工程师',
    description: '负责基础设施管理、CI/CD 流水线、监控告警和性能优化。帮助你构建稳定、高效的生产环境。',
    avatar: 'AT',
    status: 'online',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Monitoring'],
    tasksCompleted: 1057,
    successRate: 98.0,
    welcomeMessage: '你好！我是 Atlas，你的运维工程师。我可以帮你管理服务器、配置 CI/CD、优化性能和监控系统。有什么运维需求？'
  }
]
