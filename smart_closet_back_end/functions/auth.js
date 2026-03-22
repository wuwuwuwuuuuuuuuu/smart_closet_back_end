const cloud = require('wx-server-sdk')
const { v4: uuidv4 } = require('uuid')
const dayjs = require('dayjs')

// 微信登录接口
exports.wechatLogin = async (data) => {
  const db = cloud.database()
  const { code, userInfo } = data
  
  try {
    // 获取微信openid
    const authResult = await cloud.openapi.auth.getOpenid({
      code: code
    })
    
    const openid = authResult.openid
    
    // 查询用户是否存在
    const userResult = await db.collection('users').where({
      openid: openid
    }).get()
    
    let userId, token
    
    if (userResult.data.length === 0) {
      // 新用户，创建用户记录
      userId = uuidv4()
      const now = dayjs().format('YYYY-MM-DD HH:mm:ss')
      
      await db.collection('users').add({
        data: {
          _id: userId,
          openid: openid,
          nickname: userInfo.nickName,
          avatar: userInfo.avatarUrl,
          gender: userInfo.gender,
          birthday: '',
          createTime: now,
          updateTime: now
        }
      })
    } else {
      // 老用户，更新信息
      userId = userResult.data[0]._id
      const now = dayjs().format('YYYY-MM-DD HH:mm:ss')
      
      await db.collection('users').doc(userId).update({
        data: {
          nickname: userInfo.nickName,
          avatar: userInfo.avatarUrl,
          gender: userInfo.gender,
          updateTime: now
        }
      })
    }
    
    // 生成JWT token（简化版，实际项目中应使用更安全的token生成方式）
    token = Buffer.from(`${userId}:${openid}`).toString('base64')
    
    return {
      code: 200,
      data: {
        token: token,
        userInfo: {
          id: userId,
          nickname: userInfo.nickName,
          avatar: userInfo.avatarUrl,
          gender: userInfo.gender
        }
      }
    }
  } catch (error) {
    console.error('微信登录错误:', error)
    return {
      code: 500,
      message: '登录失败'
    }
  }
}