import { defineService } from '../../../../src/index'

export default defineService({
  handler(ctx) {
    ctx.send(ctx.query)
  },
})
