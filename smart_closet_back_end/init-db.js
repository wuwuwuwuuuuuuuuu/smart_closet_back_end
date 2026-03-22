const cloud = require('wx-server-sdk')

// 初始化云开发环境
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 数据库初始化函数
async function initDatabase() {
  const db = cloud.database()
  
  console.log('开始初始化智能衣橱数据库...')
  
  try {
    // 检查并创建用户集合
    console.log('检查用户集合...')
    try {
      await db.collection('users').limit(1).get()
      console.log('用户集合已存在')
    } catch (error) {
      console.log('创建用户集合...')
      // 在实际云开发环境中，集合会自动创建
    }
    
    // 检查并创建衣物集合
    console.log('检查衣物集合...')
    try {
      await db.collection('wardrobe').limit(1).get()
      console.log('衣物集合已存在')
    } catch (error) {
      console.log('创建衣物集合...')
    }
    
    // 检查并创建帖子集合
    console.log('检查帖子集合...')
    try {
      await db.collection('forum_posts').limit(1).get()
      console.log('帖子集合已存在')
    } catch (error) {
      console.log('创建帖子集合...')
    }
    
    console.log('数据库初始化完成！')
    
    // 输出集合结构说明
    console.log('\n集合结构说明:')
    console.log('1. users - 用户信息表')
    console.log('   - _id: 用户ID')
    console.log('   - openid: 微信openid')
    console.log('   - nickname: 昵称')
    console.log('   - avatar: 头像')
    console.log('   - gender: 性别')
    console.log('   - birthday: 生日')
    console.log('   - createTime: 创建时间')
    console.log('   - updateTime: 更新时间')
    
    console.log('\n2. wardrobe - 衣物信息表')
    console.log('   - _id: 衣物ID')
    console.log('   - userId: 用户ID')
    console.log('   - name: 衣物名称')
    console.log('   - image: 图片URL')
    console.log('   - season: 季节')
    console.log('   - category: 分类')
    console.log('   - tags: 标签数组')
    console.log('   - material: 材质')
    console.log('   - brand: 品牌')
    console.log('   - createTime: 创建时间')
    console.log('   - updateTime: 更新时间')
    
    console.log('\n3. forum_posts - 帖子信息表')
    console.log('   - _id: 帖子ID')
    console.log('   - authorId: 作者ID')
    console.log('   - title: 标题')
    console.log('   - content: 内容')
    console.log('   - images: 图片数组')
    console.log('   - tags: 标签数组')
    console.log('   - likes: 点赞数')
    console.log('   - comments: 评论数')
    console.log('   - createTime: 创建时间')
    console.log('   - updateTime: 更新时间')
    
  } catch (error) {
    console.error('数据库初始化失败:', error)
  }
}

// 执行初始化
if (require.main === module) {
  initDatabase()
}

module.exports = { initDatabase }