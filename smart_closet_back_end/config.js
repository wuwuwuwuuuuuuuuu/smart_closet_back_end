// 环境配置
module.exports = {
  // 云开发环境ID
  envId: process.env.ENV_ID || 'your-env-id',
  
  // 接口配置
  api: {
    prefix: '/api',
    version: 'v1'
  },
  
  // 数据字典
  dictionary: {
    // 季节类型
    seasons: {
      spring: '春季',
      summer: '夏季',
      autumn: '秋季',
      winter: '冬季',
      all: '通用'
    },
    
    // 衣物分类
    categories: {
      top: '上衣',
      pants: '裤子',
      skirt: '裙子',
      coat: '外套',
      hat: '帽子',
      shoes: '鞋子',
      accessory: '配饰'
    },
    
    // 帖子类型
    postTypes: {
      share: '分享',
      question: '提问',
      advice: '建议'
    }
  },
  
  // 分页配置
  pagination: {
    defaultPage: 1,
    defaultLimit: 20,
    maxLimit: 100
  },
  
  // 上传配置
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif'],
    maxFiles: 9
  }
}