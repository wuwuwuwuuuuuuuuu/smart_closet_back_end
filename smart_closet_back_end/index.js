const cloud = require('wx-server-sdk')
const auth = require('./functions/auth')
const user = require('./functions/user')
const wardrobe = require('./functions/wardrobe')
const upload = require('./functions/upload')
const forum = require('./functions/forum')
const tryon = require('./functions/tryon')

// 初始化云开发环境
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 云函数主入口
exports.main = async (event, context) => {
  const { path, data } = event
  
  try {
    // 路由分发
    switch (path) {
      case '/api/auth/wechat-login':
        return await auth.wechatLogin(data)
      case '/api/user/info':
        return await user.getUserInfo(data, context)
      case '/api/wardrobe/list':
        return await wardrobe.getWardrobeList(data)
      case '/api/wardrobe/add':
        return await wardrobe.addWardrobeItem(data)
      case '/api/upload/image':
        return await upload.uploadImage(data)
      case '/api/forum/posts':
        return await forum.getPosts(data)
      case '/api/forum/create':
        return await forum.createPost(data)
      case '/api/tryon/ai':
        return await tryon.aiTryOn(data)
      default:
        return {
          code: 404,
          message: '接口不存在'
        }
    }
  } catch (error) {
    console.error('接口错误:', error)
    return {
      code: 500,
      message: '服务器内部错误',
      error: error.message
    }
  }
}