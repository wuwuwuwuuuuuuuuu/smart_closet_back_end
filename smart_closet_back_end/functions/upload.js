const cloud = require('wx-server-sdk')

// 图片上传
exports.uploadImage = async (data) => {
  const { file, type = 'wardrobe' } = data
  
  if (!file) {
    return {
      code: 400,
      message: '文件不能为空'
    }
  }
  
  try {
    // 生成文件名
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(2, 8)
    const fileName = `${type}/${timestamp}_${randomStr}.jpg`
    
    // 上传到云存储
    const uploadResult = await cloud.uploadFile({
      cloudPath: fileName,
      fileContent: Buffer.from(file, 'base64')
    })
    
    // 获取文件访问URL
    const fileUrl = await cloud.getTempFileURL({
      fileList: [uploadResult.fileID]
    })
    
    return {
      code: 200,
      data: {
        url: fileUrl.fileList[0].tempFileURL
      }
    }
  } catch (error) {
    console.error('图片上传错误:', error)
    return {
      code: 500,
      message: '图片上传失败'
    }
  }
}