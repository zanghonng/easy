import { Buffer } from 'node:buffer'
import crypto from 'node:crypto'

export const myJwt = {
  _sign(content: string, secret: any) {
    const r = crypto.createHmac('sha256', secret).update(content).digest('base64')
    return this._base64urlEscape(r)
  },
  _base64urlEscape(str: string) {
    return str.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
  },
  _toBase64(content: Record<string, any>) {
    return this._base64urlEscape(Buffer.from(JSON.stringify(content)).toString('base64'))
  },
  _base64urlUnescape(str: string) {
    str += Array.from({ length: 5 - str.length % 4 }).join('=')
    return str.replace(/-/g, '+').replace(/_/g, '/')
  },
  sign(data: Record<string, any>, secret: any, option: { expiresIn: number | string }) {
    const expiresIn = option.expiresIn || 0
    let timeout = 0
    if (typeof expiresIn === 'number') {
      timeout = expiresIn
    }
    else if (typeof expiresIn === 'string') {
      if (expiresIn.includes('m')) {
        timeout = Number.parseInt(expiresIn) * 60
      }
      else if (expiresIn.includes('h')) {
        timeout = Number.parseInt(expiresIn) * 60 * 60
      }
      else if (expiresIn.includes('d')) {
        timeout = Number.parseInt(expiresIn) * 24 * 60 * 60
      }
    }
    const header = this._toBase64({ typ: 'JWT', alg: 'HS256' })
    data.iat = ~~(+new Date() / 1000)
    data.exp = data.iat + timeout
    const content = this._toBase64(data)
    const sign = this._sign([header, content].join('.'), secret)
    return [header, content, sign].join('.')
  },
  decode(token: string, secret: any) {
    const [header, content, sign] = token.split('.')
    const newSign = this._sign([header, content].join('.'), secret)
    if (sign === newSign) {
      const payload = JSON.parse(Buffer.from(this._base64urlUnescape(content), 'base64').toString())
      const time = ~~(+new Date() / 1000)
      if (time > payload.exp) {
        throw new Error('已过期')
      }
      return payload
    }
    else {
      throw new Error('被篡改')
    }
  },
  verify(token: any, secret: any) {
    return this.decode(token, secret)
  },
}

export default {
  sign(data: Record<string, any>, secret: any, option: { expiresIn: number | string }) {
    return myJwt.sign(data, secret, option)
  },
  verify(Authorization: string, secret: any) {
    if (Authorization.includes('Bearer')) {
      Authorization = Authorization.split(' ')[1]
    }
    return myJwt.verify(Authorization, secret)
  },
}

// console.log(myJwt.sign({ name: 'zzh', id: '666zzh' }, 'zzhtest', { expiresIn: 55 }))
// console.log(myJwt.decode('eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJuYW1lIjoi6Ien5b-X6bi_IiwiaWQiOiI2NjZ6emgiLCJpYXQiOjE2OTY4MzY0MTQsImV4cCI6MTY5NjgzNjQ2OX0.t3YnXw2-CnHmKDfB333hhrNxh8taCk-4wJcdy-PcmXM', 'zzhtest'))
