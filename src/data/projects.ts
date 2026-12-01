export type Project = {
  index: string;
  title: string;
  englishTitle: string;
  summary: string;
  tags: string[];
  accent: "blue" | "rust" | "green";
  detail?: string;
  tech?: string[];
  features?: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "知识图谱智能导学平台",
    englishTitle: "Knowledge Graph Learning Guide",
    summary:
      "围绕课程知识图谱组织学习资源，从学习者状态出发设计导学路径，并延展到微信小程序端。",
    tags: ["知识图谱", "学习者建模", "微信小程序"],
    accent: "blue",
  },
  {
    index: "02",
    title: "个性化在线教育系统",
    englishTitle: "Personalized Learning System",
    summary:
      "把推荐算法放进真实的在线学习场景，关注资源匹配、学习路径和教学反馈之间的闭环。",
    tags: ["推荐系统", "在线教育", "系统设计"],
    accent: "rust",
  },
  {
    index: "03",
    title: "广告投放实时优化研究",
    englishTitle: "Real-Time Advertising Optimization",
    summary:
      "面向实时反馈的投放场景，研究强化学习如何参与广告策略优化，并形成一项发明专利方案。",
    tags: ["强化学习", "投放优化", "实时反馈"],
    accent: "green",
  },
  {
    index: "04",
    title: "学生宿舍管理系统",
    englishTitle: "Dormitory Management System",
    summary:
      "面向高校宿舍日常管理的全栈 Web 系统，覆盖档案、住宿、报修、查寝、违纪、卫生、访客、费用与公告全流程，支持四类角色分权操作。",
    tags: ["Spring Boot", "Vue 3", "MySQL", "权限管理"],
    accent: "blue",
    detail:
      "系统围绕学生在住宿舍的完整生命周期设计：管理员维护学生档案与宿舍资源，宿管员处理报修与住宿调换，辅导员登记查寝与违纪记录，学生查看本人宿舍、费用与报修情况。新增学生时自动联动开通登录账号，编辑与删除同步维护账号状态，减少后台重复配置；工作台按角色展示统计图表、最新报修与公告通知。",
    tech: [
      "Spring Boot 2.7",
      "JDK 8",
      "MyBatis-Plus",
      "MySQL 8",
      "Vue 3",
      "Vite",
      "Pinia",
      "Element Plus",
      "ECharts",
      "JWT 鉴权",
    ],
    features: [
      "管理员、宿管员、辅导员、学生四种角色，登录与接口级权限控制",
      "学生档案与登录账号联动：新增自动建号、编辑同步资料、删除停用账号",
      "楼栋—房间—床位—住宿记录全链路关联，支持入住与调换",
      "报修工单流转、查寝违纪、卫生检查、访客登记与费用缴纳记录",
      "管理端统计图表、公告通知与学生个人专属工作台",
    ],
  },
];
