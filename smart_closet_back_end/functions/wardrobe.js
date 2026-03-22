const cloud = require('wx-server-sdk')
const { v4: uuidv4 } = require('uuid')
const dayjs = require('dayjs')

// 获取衣物列表
exports.getWardrobeList = async (data) => {
  const db = cloud.database()
  const { season, category, keyword, page = 1, limit = 20, token } = data
  
  // 解析token获取用户ID
  const tokenInfo = parseToken(token)
  if (!tokenInfo) {
    return {
      code: 401,
      message: 'Token无效'
    }
  }
  
  try {
    // 构建查询条件
    let query = db.collection('wardrobe').where({
      userId: tokenInfo.userId
    })
    
    // 添加筛选条件
    if (season && season !== 'all') {
      query = query.where({
        season: season
      })
    }
    
    if (category) {
      query = query.where({
        category: category
      })
    }
    
    if (keyword) {
      query = query.where({
        name: db.RegExp({
          regexp: keyword,
          options: 'i'
        })
      })
    }
    
    // 分页查询
    const result = await query
      .orderBy('createTime', 'desc')
      .skip((page - 1) * limit)
      .limit(limit)
      .get()
    
    const totalResult = await query.count()
    
    return {
      code: 200,
      data: {
        list: result.data.map(item => ({
          id: item._id,
          name: item.name,
          image: item.image,
          season: item.season,
          category: item.category,
          tags: item.tags || [],
          createTime: item.createTime
        })),
        total: totalResult.total,
        page: parseInt(page),
        limit: parseInt(limit)
      }
    }
  } catch (error) {
    console.error('获取衣物列表错误:', error)
    return {
      code: 500,
      message: '获取衣物列表失败'
    }
  }
}

// 添加衣物
exports.addWardrobeItem = async (data) => {
  const db = cloud.database()
  const { name, image, season, category, tags, material, brand, token } = data
  
  // 解析token获取用户ID
  const tokenInfo = parseToken(token)
  if (!tokenInfo) {
    return {
      code: 401,
      message: 'Token无效'
    }
  }
  
  try {
    const itemId = uuidv4()
    const now = dayjs().format('YYYY-MM-DD HH:mm:ss')
    
    await db.collection('wardrobe').add({
      data: {
        _id: itemId,
        userId: tokenInfo.userId,
        name: name,
        image: image,
        season: season,
        category: category,
        tags: tags || [],
        material: material || '',
        brand: brand || '',
        createTime: now,
        updateTime: now
      }
    })
    
    return {
      code: 200,
      data: {
        id: itemId
      }
    }
  } catch (error) {
    console.error('添加衣物错误:', error)
    return {
      code: 500,
      message: '添加衣物失败'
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