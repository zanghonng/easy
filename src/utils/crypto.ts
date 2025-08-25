import crypto from 'node:crypto'

export function uuid() {
  return (~~(+new Date() / 1000)).toString(36).split('').reverse().join('') + Math.random().toString(36).slice(4, 6)
}

export function createMd5(str: string) {
  return crypto.createHash('md5').update(str).digest('hex')
}
export function createSha1(str: string) {
  return crypto.createHash('sha1').update(str).digest('hex')
}
export function createSha256(str: string) {
  return crypto.createHash('sha256').update(str).digest('hex')
}
export function createSha3(str: string) {
  return crypto.createHash('sha3').update(str).digest('hex')
}
