import { defineSchema } from '../../../../../src'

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
// export default {
//   query: {
//     name: { type: 'string' },
//     sex: { type: 'string' },
//   },
//   params: {
//     name: { type: 'string' },
//     age: { type: 'number' },
//     isMax: { type: 'boolean' },
//   },
//   response: {
//     200: {
//       type: 'object',
//       properties: {
//         hello: { type: 'string' },
//       },
//     },
//   },
// } as const
