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
    title: "基于 YOLO 的垃圾分类识别系统",
    englishTitle: "YOLO Garbage Classification System",
    summary:
      "融合 AI 目标检测、前后端分离管理后台、数据可视化看板与多角色权限，支持图片和摄像头识别。",
    tags: ["YOLO", "Flask", "Vue 3", "ECharts"],
    accent: "rust",
    detail:
      "系统支持上传垃圾图片或调用摄像头逐帧识别，输出四类垃圾的边界框、置信度和处置建议；识别记录、分类知识库、统计看板和后台内容管理形成完整业务闭环。未放置真实模型权重时，会自动进入 Mock 演示模式，保证全流程可运行。",
    tech: [
      "Python 3.11+",
      "Flask 3",
      "SQLAlchemy",
      "JWT 鉴权",
      "ONNX Runtime / Ultralytics YOLO",
      "OpenCV",
      "Vue 3",
      "Vite",
      "Element Plus",
      "ECharts",
      "SQLite / MySQL",
    ],
    features: [
      "图片与摄像头识别，展示类别、边界框、置信度和处置建议",
      "识别历史按类别、时间和关键字筛选，支持详情查看与删除",
      "分类占比、来源占比、识别趋势、类别排行等多维统计图表",
      "分类科普文章、阅读量统计与管理员内容发布管理",
      "管理员和普通用户权限隔离，支持用户启停、角色调整和全局记录管理",
      "ONNX → PT → Mock 三级推理回退，并支持多个检测模型切换",
    ],
    repo: "https://github.com/wudgsfd/garbage-yolo-system",
  },
  {
    index: "05",
    title: "校园二手交易平台",
    englishTitle: "Campus Second-hand Market",
    summary:
      "面向高校学生的二手物品交易平台，覆盖商品发布审核、搜索收藏、留言私信、下单交易、互评和后台运营。",
    tags: ["Spring Boot 3", "Vue 3", "MySQL", "JWT"],
    accent: "green",
    detail:
      "平台完整实现校园二手交易的商品生命周期与订单状态流转。学生可以发布商品、沟通留言、收藏和下单，管理员负责商品审核、举报处理、公告分类与数据统计；商品审核、订单取消、库存恢复和买卖双方评价均有明确业务规则。",
    tech: [
      "Java 21",
      "Spring Boot 3.3",
      "MyBatis-Plus",
      "MySQL 8",
      "JWT / BCrypt",
      "Vue 3",
      "Vite",
      "Pinia",
      "Element Plus",
      "ECharts",
    ],
    features: [
      "商品发布、图片上传、分类筛选、搜索排序、收藏和留言私信",
      "下单、模拟付款、确认收货、取消订单与买卖双方评价",
      "商品审核、驳回修改、强制下架、举报处理和公告分类管理",
      "用户封禁、商品与订单统计、成交额趋势和分类占比看板",
      "内置多状态商品、订单、评价、举报、公告和消息演示数据",
    ],
    repo: "https://github.com/wudgsfd/campus-secondhand-market",
  },
  {
    index: "06",
    title: "电脑数码商城系统",
    englishTitle: "Computer Mall System",
    summary:
      "面向电脑数码品类的在线商城，包含前台购物、订单支付、地址收藏评价，以及后台商品、订单、用户和轮播图管理。",
    tags: ["Spring Boot 3", "Vue 3", "MySQL", "ECharts"],
    accent: "blue",
    detail:
      "前台覆盖商品浏览、搜索筛选、购物车、结算、模拟支付、订单跟踪和评价；后台提供销售看板、商品与分类维护、订单流转、用户权限和轮播图管理。系统内置商品图片、分类数据和批量商品数据，可离线完成演示。",
    tech: [
      "Java 21",
      "Spring Boot 3.3",
      "MyBatis-Plus",
      "MySQL 8",
      "JWT / BCrypt",
      "Vue 3",
      "Vite",
      "Pinia",
      "Element Plus",
      "ECharts",
    ],
    features: [
      "商品搜索、分类筛选、排序、详情评价、收藏、购物车和结算下单",
      "库存校验、下单扣减、取消回滚、模拟支付和订单状态流转",
      "收货地址、订单中心、商品评价和个人中心",
      "销售趋势、分类占比、热销排行及商品、分类、订单、用户管理",
      "前台与后台独立登录入口，后台接口进行 ADMIN 角色校验",
    ],
    repo: "https://github.com/wudgsfd/computer-mall-system",
  },
  {
    index: "07",
    title: "校园失物智能匹配与认领核验系统",
    englishTitle: "Campus Lost & Found Matching System",
    summary:
      "基于多模态大模型的校园失物招领系统，支持图片理解、混合相似度匹配、AI 出题评分、管理员审核和认领码发放。",
    tags: ["多模态大模型", "智能匹配", "Spring Boot", "Vue 3"],
    accent: "rust",
    detail:
      "发布失物或招领信息后，系统结合文本相似度、图像感知哈希、类目、地点和时间进行加权匹配；认领时由 AI 生成个性化核验问题并逐题评分，管理员复核后发放认领码。模型服务不可用时可降级到本地算法，不阻塞基础业务流程。",
    tech: [
      "JDK 8",
      "Spring Boot 2.7",
      "Spring Security / JWT",
      "MyBatis-Plus",
      "MySQL / H2",
      "Vue 3",
      "Vite",
      "Pinia",
      "Element Plus",
      "ECharts",
    ],
    features: [
      "多图上传、视觉描述、文本向量化、感知哈希和混合相似度推荐",
      "失物招领信息发布、检索、编辑、关闭与站内消息通知",
      "AI 生成核验问题、逐题评分、提交认领申请和管理员复核",
      "认领码发放、现场领取确认、物品状态闭环和 AI 调用日志",
      "管理员数据看板、认领审核，以及普通用户和管理员双角色权限",
    ],
    repo: "https://github.com/wudgsfd/campus-lost-found",
  },
  {
    index: "08",
    title: "学生宿舍管理系统",
    englishTitle: "Dormitory Management System",
    summary:
      "面向高校宿舍日常管理的全栈 Web 系统，覆盖档案、住宿、报修、查寝、违纪、卫生、访客、费用与公告全流程，支持四类角色分权操作。",
    tags: ["Spring Boot", "Vue 3", "MySQL", "权限管理"],
    accent: "green",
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
    repo: "https://github.com/wudgsfd/dorm-management-system",
  },
];
