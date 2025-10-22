const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  publicPath: process.env.NODE_ENV === 'production' 
    ? '/treasure-hunt-vue/'  // 与您的仓库名一致
    : '/',
  transpileDependencies: true
})