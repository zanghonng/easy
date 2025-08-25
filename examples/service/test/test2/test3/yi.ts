import { defineService } from '../../../../../src/index'
import schema from './__schema'

export default defineService({
  schema,
  handler(ctx) {
    const test = {
      a: 1,
      b: 2,
    }
    ctx.send(ctx.omit(test, 'a'))
  },
})
