document.querySelector("ninja-keys").data = [
  
  
    {
      id: "/zh/",
      title: "首页",
      description: "靳以翔的个人主页，介绍机器人操作学习、跨本体动作重定向、VLA 后训练和全身移动操作研究。",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/"; },
    },
  
    {
      id: "/zh/cv/",
      title: "个人简历",
      description: "靳以翔（Yixiang Jin）· 算法工程师 · 机器人学博士",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/cv/"; },
    },
  
    {
      id: "/zh/projects/",
      title: "项目",
      description: "机器人操作学习与全身控制的实机演示、技术方法和实验结果。",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/projects/"; },
    },
  
    {
      id: "/zh/projects/mobile_wbc_manipulation/",
      title: "基于全身控制（WBC）的移动操作",
      description: "结合移动式 UMI 的统一全身动作表示与全身控制（WBC），实现策略跨本体部署，在指定餐具整理测试中取得 100% 的端到端成功率。",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/projects/mobile_wbc_manipulation/"; },
    },
  
    {
      id: "/zh/projects/umi_vla_acceleration/",
      title: "跨本体 UMI：VLA 后训练与轨迹加速",
      description: "通过可穿戴式与移动式 UMI 采集示范，结合跨本体动作重定向、π0.5 微调与 RECAP 离线强化学习，在 B 样条 5× 档位下用 45 秒完成桌面整理测试。",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/projects/umi_vla_acceleration/"; },
    },
  
    {
      id: "/zh/publications/",
      title: "论文",
      description: "按发表年份倒序排列，保留英文原题以便检索和引用。",
      section: "站内导航",
      handler: () => { window.location.href = "/zh/publications/"; },
    },
  
];
