import { cwd } from 'node:process'
import { nodeServerWrap } from '../src/adapter'
import Easy from '../src/index'

// 最小配置
const config = {
  debug: true, // 输出调试信息
  baseDir: cwd(), // 应用根目录
  controllerDir: 'examples/service',
}
const app = new Easy(config)
nodeServerWrap(app.serve, 3000)
