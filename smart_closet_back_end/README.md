# 智能衣橱微信云开发后端

基于微信云开发的智能衣橱小程序后端服务，提供完整的衣物管理、社区交流和AI试穿功能。

## 功能特性

- ✅ 微信登录认证
- ✅ 用户信息管理
- ✅ 衣物分类管理
- ✅ 图片上传功能
- ✅ 社区帖子系统
- ✅ AI试穿功能（模拟）
- ✅ 数据分页查询
- ✅ 错误统一处理

## 项目结构

```
smart_closet_back_end/
├── index.js              # 云函数主入口
├── package.json          # 项目配置
├── config.js             # 配置文件
├── init-db.js            # 数据库初始化脚本
├── README.md             # 项目说明
└── functions/            # 功能模块
    ├── auth.js           # 认证模块
    ├── user.js           # 用户管理
    ├── wardrobe.js       # 衣物管理
    ├── upload.js         # 图片上传
    ├── forum.js          # 社区功能
    └── tryon.js          # AI试穿
```

## 快速开始

### 1. 环境准备

1. 安装 Node.js (版本 14+)
2. 创建微信云开发环境
3. 获取云开发环境ID

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境

1. 在微信开发者工具中创建云开发环境
2. 将环境ID配置到 `config.js` 文件中
3. 或在环境变量中设置 `ENV_ID`

### 4. 部署到云开发

1. 在微信开发者工具中上传云函数
2. 或使用命令行工具部署：

```bash
# 安装云开发 CLI
npm install -g @cloudbase/cli

# 登录
tcb login

# 部署云函数
tcb functions:deploy smart-closet-backend -e your-env-id
```

### 5. 初始化数据库

```bash
node init-db.js
```

## 接口调用示例

### 微信登录

```javascript
wx.request({
  url: 'https://your-domain.com/api/auth/wechat-login',
  method: 'POST',
  data: {
    code: '微信登录code',
    userInfo: {
      nickName: '用户昵称',
      avatarUrl: '头像URL',
      gender: 1
    }
  },
  success: (res) => {
    console.log('登录成功:', res.data)
  }
})
```

### 获取衣物列表

```javascript
wx.request({
  url: 'https://your-domain.com/api/wardrobe/list',
  method: 'GET',
  header: {
    'Authorization': 'Bearer ' + token
  },
  data: {
    season: 'spring',
    category: 'top',
    page: 1,
    limit: 20
  },
  success: (res) => {
    console.log('获取成功:', res.data)
  }
})
```

## 数据库设计

### 用户表 (users)
- _id: 用户ID
- openid: 微信openid
- nickname: 昵称
- avatar: 头像
- gender: 性别
- birthday: 生日
- createTime: 创建时间
- updateTime: 更新时间

### 衣物表 (wardrobe)
- _id: 衣物ID
- userId: 用户ID
- name: 衣物名称
- image: 图片URL
- season: 季节
- category: 分类
- tags: 标签数组
- material: 材质
- brand: 品牌
- createTime: 创建时间
- updateTime: 更新时间

### 帖子表 (forum_posts)
- _id: 帖子ID
- authorId: 作者ID
- title: 标题
- content: 内容
- images: 图片数组
- tags: 标签数组
- likes: 点赞数
- comments: 评论数
- createTime: 创建时间
- updateTime: 更新时间

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 开发说明

### 本地开发

1. 使用微信开发者工具进行本地调试
2. 配置本地云函数环境
3. 使用模拟数据进行测试

### 生产部署

1. 确保所有依赖正确安装
2. 配置正确的云开发环境ID
3. 上传并部署云函数
4. 测试所有接口功能

## 注意事项

1. **安全性**: 实际生产环境中应使用更安全的token生成和验证机制
2. **性能**: 大数据量查询时应使用合适的索引
3. **文件上传**: 注意文件大小限制和格式验证
4. **错误处理**: 完善的错误日志记录和监控

## 技术支持

如有问题请联系开发团队或查看微信云开发官方文档。