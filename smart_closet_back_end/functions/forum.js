const cloud = require('wx-server-sdk')
const { v4: uuidv4 } = require('uuid')
const dayjs = require('dayjs')

// 获取帖子列表
exports.getPosts = async (data) => {
  const db = cloud.database()
  const { type, page = 1, limit = 10 } = data
  
  try {
    let query = db.collection('forum_posts')
    
    // 添加类型筛选
    if (type) {
      query = query.where({
        type: type
      })
    }
    
    // 分页查询
    const result = await query
      .orderBy('createTime', 'desc')
      .skip((page - 1) * limit)
      .limit(limit)
      .get()
    
    // 获取作者信息
    const postsWithAuthor = await Promise.all(
      result.data.map(async (post) => {
        const authorResult = await db.collection('users').doc(post.authorId).get()
        const author = authorResult.data
        
        return {
          id: post._id,
          title: post.title,
          content: post.content,
          images: post.images || [],
          author: {
            id: author._id,
            nickname: author.nickname,
            avatar: author.avatar
          },
          likes: post.likes || 0,
          comments: post.comments || 0,
          createTime: post.createTime
        }
      })
    )
    
    return {
      code: 200,
      data: {
        list: postsWithAuthor
      }
    }
  } catch (error) {
    console.error('获取帖子列表错误:', error)
    return {
      code: 500,
      message: '获取帖子列表失败'
    }
  }
}

// 发布帖子
exports.createPost = async (data) => {
  const db = cloud.database()
  const { title, content, images, tags, token } = data
  
  // 解析token获取用户ID
  const tokenInfo = parseToken(token)
  if (!tokenInfo) {
    return {
      code: 401,
      message: 'Token无效'
    }
  }
  
  if (!title || !content) {
    return {
      code: 400,
      message: '标题和内容不能为空'
    }
  }
  
  try {
    const postId = uuidv4()
    const now = dayjs().format('YYYY-MM-DD HH:mm:ss')
    
    await db.collection('forum_posts').add({
      data: {
        _id: postId,
        authorId: tokenInfo.userId,
        title: title,
        content: content,
        images: images || [],
        tags: tags || [],
        likes: 0,
        comments: 0,
        createTime: now,
        updateTime: now
      }
    })
    
    return {
      code: 200,
      data: {
        id: postId
      }
    }
  } catch (error) {
    console.error('发布帖子错误:', error)
    return {
      code: 500,
      message: '发布帖子失败'
    }
  }
}

// 解析token（与user.js中的相同）
function parseToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf-8')
    const [userId, openid] = decoded.split(':')
    return { userId, openid }
  } catch (error) {
    return null
  }
}