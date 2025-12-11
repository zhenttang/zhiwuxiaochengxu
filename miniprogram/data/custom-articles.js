// 示例文章，演示 ContentBlock 结构（支持加粗与高亮范围）
module.exports = [
  {
    id: "sample-binghai-10046",
    categoryId: "sub_2_1",
    title: "红花蕉的病害及防治",
    subtitle: "斑枯病、炭疽病的症状与处理要点",
    author: "养花大全花花",
    date: "2025-12-01",
    readTime: 6,
    difficulty: "Medium",
    sunlight: "Medium",
    cover: "/assets/binghai-10046/327e71d860b9b824284c4dc2e484c3ce.jpg",
    tags: ["病害", "防治", "红花蕉"],
    content: [
      {
        type: "text",
        value: "红花蕉叶片嫩绿、花朵鲜艳，在园林和经济价值上都很高，但在生长过程中易受病害侵袭。",
        bold: [{ start: 23, end: 29 }]
      },
      {
        type: "heading",
        value: "斑枯病症状",
        level: 2
      },
      {
        type: "text",
        value: "叶片初现红褐色小斑点，逐渐连片成大片枯叶。冬季收集病叶焚烧，发病初中期喷药防治，严重时及时移除病株。",
        highlight: [{ start: 20, end: 32, color: "#fef3c7" }]
      },
      {
        type: "image",
        src: "/assets/binghai-10046/d1507226c251a135c48f8999df7a8ec3.jpg",
        caption: "斑枯病叶片示例"
      },
      {
        type: "heading",
        value: "炭疽病症状",
        level: 2
      },
      {
        type: "text",
        value: "由炭疽病菌引起，危害叶片导致枯萎死亡。处理同斑枯病：冬季烧毁枯叶，发病立即喷药阻止扩散。",
        bold: [{ start: 1, end: 5 }]
      },
      {
        type: "image",
        src: "/assets/binghai-10046/da20f22d8c564ae8b7dfaa2f682225be.jpg",
        caption: "炭疽病示例"
      },
      {
        type: "list",
        items: [
          "冬季收集并焚烧病叶，阻断二次感染",
          "发病初期/中期喷药，遵医嘱安全间隔期",
          "重病株及时移除，避免交叉感染"
        ]
      }
    ]
  }
];

