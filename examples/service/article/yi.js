import { defineService } from '../../../src/index'

export default defineService({
  schema: {
    query: {
      username: { type: 'string', required: true },
      password: { type: 'string', required: true },
    },
  },
  handler(ctx) {
    ctx.send(ctx.query)
  },
})
