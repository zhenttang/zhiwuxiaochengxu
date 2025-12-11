# Plant Zen 微信小程序

基于微信原生小程序框架开发的植物知识库应用，一比一复刻 React 版本的 UI 和功能。

## 📁 项目结构

```
miniprogram/
├── app.js                 # 全局应用逻辑
├── app.json              # 全局配置（TabBar、页面路由等）
├── app.wxss              # 全局样式
├── pages/                # 页面目录
│   └── index/            # 首页（知识库/收藏/设置）
│       ├── index.js
│       ├── index.wxml
│       ├── index.wxss
│       └── index.json
├── components/            # 自定义组件
│   ├── article-card/     # 文章卡片组件
│   └── badge/           # 标签组件
├── data/                 # 数据文件
│   ├── articles.json     # 文章数据
│   ├── categories.json   # 分类数据
│   └── sponsors.json     # 赞助数据
├── utils/                # 工具函数（待添加）
├── sitemap.json          # 站点地图配置
└── project.config.json   # 项目配置
```

## ✨ 已实现功能

### 首页（index）
- ✅ 底部 TabBar（知识库/收藏/我的）
- ✅ 知识库视图
  - 左侧分类导航
  - 搜索功能
  - 文章列表展示
  - 分类筛选
- ✅ 收藏视图
  - 收藏列表
  - 空状态提示
- ✅ 设置视图
  - 个人信息展示
  - 设置项列表

### 组件
- ✅ ArticleCard（文章卡片）
- ✅ Badge（标签）

### 数据管理
- ✅ 全局状态管理（app.globalData）
- ✅ 收藏功能（本地存储）
- ✅ 深色模式支持

## 🚀 开发指南

### 1. 在微信开发者工具中打开项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择 `miniprogram` 目录
4. 填写 AppID（测试可以使用测试号）

### 2. 配置 AppID

在 `project.config.json` 中配置你的 AppID：

```json
{
  "appid": "your-appid-here"
}
```

### 3. 运行项目

直接在微信开发者工具中运行即可。

## 📝 待完成功能

### 页面
- [ ] 文章详情页（article-detail）
- [ ] 隐私设置页（privacy）
- [ ] 帮助反馈页（help）
- [ ] 关于我们页（about）
- [ ] 用户协议页（agreement）
- [ ] 隐私政策页（policy）
- [ ] 评分页面（rate）
- [ ] 开发者主页（portfolio）
- [ ] 赞助支持页（sponsor）
- [ ] 赞助历史页（sponsor-history）

### 组件
- [ ] FilterPanel（筛选面板）
- [ ] LibraryView（知识库视图组件化）
- [ ] BookmarkView（收藏视图组件化）
- [ ] SettingsView（设置视图组件化）

### 功能
- [ ] 筛选功能完善
- [ ] 深色模式切换
- [ ] 页面跳转动画
- [ ] 图标库集成（iconfont）

## 🎨 样式说明

- 使用 rpx 作为单位（1px = 2rpx）
- 支持深色模式（通过 CSS 变量实现）
- 保持与 React 版本一致的 UI 设计

## 📦 数据格式

数据文件使用 JSON 格式，与 React 版本的数据结构保持一致。

## 🔧 注意事项

1. **图标**：当前使用 emoji 作为临时图标，后续需要替换为 iconfont
2. **图片**：文章封面使用网络图片，生产环境建议使用本地图片或 CDN
3. **路由**：文章详情页等页面需要后续创建
4. **自定义 TabBar**：已在 app.json 中配置，但需要创建 custom-tab-bar 组件

## 📄 许可证

Copyright © 2025 Plant Zen

