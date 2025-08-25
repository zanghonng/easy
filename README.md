# Easy API

一个轻量极简的 API 开发框架，让开发用最少代码实现业务功能，并且通过适配器可同时运行到 serverless 和 node.js 环境。

## 特性
- **ts支持**：完善ts支持，通过宏定义`defineService`包裹业务方法，传入的参数自动校验且支持ts语法提示
- **目录结构即路由**：根据目录划分模块，自动生成路由，并根据业务schema描述自动生成接口文档，减少大量冗余代码。
- **接口描述**：支持对接口进行详细描述，通过schema定义接口参数和返回结果，实现参数验证并支持ts语法提示，并生成最权威的接口文档。
- **灵活配置**：可以定义请求方法、拦截器和错误处理，也可以通过中间件实现更多扩展功能。
- **参数验证**：支持对查询参数、路径参数、请求体进行定义。

## 安装
在`package.json` 文件中添加依赖：
```json
"devDependencies": {
  "easy": "git+https://gitee.com/zangzhihong/easy-api.git#master"
}
```
执行`npm install`命令安装依赖。

## 快速开始
创建一个`main.js`入口文件，并添加以下代码：

Node.js环境最小配置代码如下：
```typescript
import { cwd } from 'node:process'
import Easy from 'easy'
import { nodeServerWrap } from 'easy/adapter'

const config = {
  debug: true, // 输出调试信息
  baseDir: cwd(), // 应用根目录
  controllerDir: 'service',
}
const app = new Easy(config)
nodeServerWrap(app.serve, 3000)
```

UniCloud环境云对象配置代码如下：
```typescript
const APP = uniCloud.importObject('app')
APP.app({
   method: 'GET',
   path: '/user/login',
   headers: {
     Authorization: 'Bearer eyJ0eXAiOiJKsdfssssssss'
   },
   query: {name:'xxxxxxxxx',password:'666'}
})
```

UniCloud环境云函数配置代码如下：
（此处应有相应代码示例）

### 业务文件创建
创建一个`service`目录，名称可以通过`controllerDir`自定义，默认为`service`。并添加一个`user`目录，再在`user`下添加`login`文件夹，业务文件命名为`yi.js`，即会生成`/user/login`接口。

`yi.js`文件内容如下：
```typescript
import { defineService } from 'easy'

export default defineService({
  handler(ctx) {
    ctx.send(ctx.query)
  },
})
```

运行`node main.js`，访问`http://localhost:3000/user/login?name=zhangsan&age=18`，返回结果如下：
```json
{ "name": "zzh", "sex": "ll" }
```

文档接口地址为`http://localhost:3000/__doc__.html`

## 更多配置
```typescript
import { defineService } from 'easy'
export default defineService({
  disabled: true, // 是否禁用该接口
  method: 'GET|POST', // 默认不传为GET
  schema: {
    query: {
      name: { type: 'string', maxLength: 10, desc: '用户名', required: true },
      sex: { type: 'string', desc: '性别' },
    },
    body: {
      name: { type: 'string', maxLength: 10, desc: '用户名', required: true },
      sex: { type: 'string', desc: '性别' },
    },
  },
  handler(ctx) {
    ctx.send({ query: ctx.query, body: ctx.body })
  },
})
```

可通过`defineSchema`接口将接口约束提取为单独文件：
```typescript
import { defineSchema } from 'easy'
export default defineSchema({
  desc: '测试接口',
  query: {
    name: { type: 'string', required: true, a: 5 },
    sex: { type: 'string' },
    age: {
      type: 'number',
      required: true,
      default: 18,
      min: 1,
      max: 90,
    },
  },
  params: {
    name: { type: 'string' },
    age: { type: 'number' },
    isMax: { type: 'boolean' },
  },
})
```

在`yi.ts`文件中使用：
```typescript
import { defineService } from 'easy'
import schema from 'schema'

export default defineService({
  disabled: true, // 是否禁用该接口
  method: 'GET|POST', // 默认不传为GET
  schema,
  handler(ctx) {
    ctx.send({ query: ctx.query, body: ctx.body })
  },
})
```