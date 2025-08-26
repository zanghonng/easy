import { cwd } from 'node:process'
import { nodeServerWrap } from '../src/adapter'
import Easy from '../src/index'
import jwt from '../src/middleware'
import docRegister from './doc'
import busiRes from './utils/busi-res'

declare module '../src/index' {
  interface CustomContext {
    /**
     * 获取当前时间戳
     */
    addTime: () => number
    /**
     * 业务成功
     */
    busiSuc: (data: any) => void
    // 其他自定义属性
  }
  interface CustomState {
    userInfo: {
      name: string
      id: number
      role: string
      token: string
    }
  }
}

const config = {
  debug: false, // 输出调试信息
  baseDir: cwd(), // 应用根目录
  controllerDir: 'examples/service',
}

const app = new Easy(config)
Object.keys(busiRes).forEach((key) => {
  app.context[key] = busiRes[key]
})
// app.use(staticDir(path.join(config.baseDir, 'public')))
app.use(jwt.jwt({ secret: 'secret', unless: [/user/, /^\/system/] }))
docRegister(app)

// 前置钩子
app.on('request', (ctx, next) => {
  if (ctx.request.path === '/user/login') {
    // ctx.throw(401, 'Unauthorized')
    // 终止后续钩子
  }
  next()
})

// 响应后钩子（记录日志）
app.on('response', (ctx, next) => {
  next()
})

// 错误处理钩子
app.on('error', (err, ctx, next) => {
  console.error('全局错误:', err)
  // ctx.response.send({ error: 'Internal Server Error', err })
  next()
})

nodeServerWrap(app.serve, 3000)
