import { defineService } from '../../../src/index'

export default defineService({
  schema: {
    query: {
      username: { type: 'string' },
      password: { type: 'string' },
    },
  },
  handler(ctx) {
    ctx.send(ctx.query)
  },
})
