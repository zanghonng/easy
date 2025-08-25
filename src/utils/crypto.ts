import crypto from 'node:crypto'

export function uuid() {
  return (~~(+new Date() / 1000)).toString(36).split('').reverse().join('') + Math.random().toString(36).slice(4, 6)
}

export function createHash(type: 'md5' | 'sha1' | 'sha256' | 'sha3-512', str: string) {
  return crypto.createHash(type).update(str, 'utf-8').digest('hex')
}

export function createMd5(str: string) {
  return createHash('md5', str)
}
export function createSha1(str: string) {
  return createHash('sha1', str)
}
export function createSha256(str: string) {
  return createHash('sha256', str)
}
export function createSha3(str: string) {
  return createHash('sha3-512', str)
}
