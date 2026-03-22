const cloud = require('wx-server-sdk')

// 解析token（简化版）
function parseToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8')
    const [userId, openid] = decoded.split(':')
    return { userId, openid }
  } catch (error) {
    return null
  }
}

// 获取用户信息
exports.getUserInfo = async (data, context) => {
  const db = cloud.database()
  
  // 从请求头获取token
  const token = context.token || data.token
  
  if (!token) {
    return {
      code: 401,
      message: '未授权访问'
    }
  }
  
  const tokenInfo = parseToken(token)
  if (!tokenInfo) {
    return {
      code: 401,
      message: 'Token无效'
    }
  }
  
  try {
    // 查询用户信息
    const userResult = await db.collection('users').doc(tokenInfo.userId).get()
    
    if (!userResult.data) {
      return {
        code: 404,
        message: '用户不存在'
      }
    }
    
    const user = userResult.data
    
    // 获取用户的衣橱数量和帖子数量
    const wardrobeCount = await db.collection('wardrobe').where({
      userId: tokenInfo.userId
    }).count()
    
    const postCount = await db.collection('forum_posts').where({
      authorId: tokenInfo.userId
    }).count()
    
    return {
      code: 200,
      data: {
        id: user._id,
        nickname: user.nickname,
        avatar: user.avatar,
        gender: user.gender,
        birthday: user.birthday,
        wardrobeCount: wardrobeCount.total,
        postCount: postCount.total
      }
    }
  } catch (error) {
    console.error('获取用户信息错误:', error)
    return {
      code: 500,
      message: '获取用户信息失败'
    }
  }
}