// 重构后的类型定义
interface BaseSchemaField<T> {
  type: T
  required?: boolean
  message?: Record<string, string>
  default?: any
  desc?: string
  pattern?: (val: any) => boolean
}

export type SchemaField<T extends string> = T extends 'number' ? BaseSchemaField<T> & {
  min?: number
  max?: number
  message?: { min?: string, max?: string, type?: string, required?: string }
} : T extends 'string' ? BaseSchemaField<T> & {
  maxLength?: number
  message?: { maxLength?: string, pattern?: string, type?: string, required?: string }
} : T extends 'object' ? BaseSchemaField<T> & {
  properties?: SchemaDefine
  default?: () => Record<string, any>
  message?: { type?: string }
} : T extends 'array' ? BaseSchemaField<T> & {
  message?: { type?: string }
  default?: () => any[]
} : BaseSchemaField<T>

interface SchemaDefine {
  [key: string]: SchemaField<'number' | 'string' | 'object' | 'array' | 'boolean'>
}

export function validate(validatedParams: Record<string, any>, schema: SchemaDefine, errors: any[] = []): { valid: boolean, errors: string[], data?: Record<string, any> } {
  const addError = (message: string) => errors.push(message)
  const normalizeRule = (rule: any, paramName: string, value: any) => {
    if (!rule.type) return
    const normalize = {
      type: rule.type,
      default: rule.default,
      required: rule.required || true,
      validate: rule.pattern,
      message: '',
    }
    const getErrorMessage = (messageType: string, defaultMessage: string) => rule.message?.[messageType] ?? defaultMessage

    // 必填校验
    if (normalize.required) {
      normalize.validate = (val: null | undefined) => val !== null && val !== undefined
      normalize.message = getErrorMessage('required', `Parameter "${paramName}" is required.`)
      return normalize
    }
    if (rule.pattern) {
      normalize.validate = (val: any) => typeof val !== 'undefined' && rule.pattern(val)
      normalize.message = getErrorMessage('pattern', `Parameter "${paramName}" does not match required pattern.`)
      return normalize
    }
    if (normalize.type === 'object') {
      if (rule.properties) {
        validate(value, rule.properties || {}, errors)
        return
      }
      normalize.validate = (val: null) => val !== null && typeof val === 'object' && !Array.isArray(val)
      normalize.message = getErrorMessage('type', `Parameter "${paramName}" must be object`)
      return normalize
    }

    if (normalize.type === 'array') {
      normalize.validate = (val: any) => Array.isArray(val)
      normalize.message = getErrorMessage('array', `Parameter "${paramName}" must be array`)
      return normalize
    }

    if (normalize.type === 'number') {
      value = Number(value)
      validatedParams[paramName] = value
      if (typeof value !== 'number' || Number.isNaN(value)) {
        normalize.validate = () => false
        normalize.message = getErrorMessage('type', `Parameter "${paramName}" must be number`)
        return normalize
      }
      const hasMin = typeof rule.min === 'number'
      const hasMax = typeof rule.max === 'number'

      if (hasMin && hasMax) {
        normalize.validate = (val: number) => (val >= rule.min && val <= rule.max)
        normalize.message = getErrorMessage('min', `Parameter "${paramName}" must be between ${rule.min} and ${rule.max}.`)
        return normalize
      }
      if (hasMin) {
        normalize.validate = (val: number) => val >= rule.min
        normalize.message = getErrorMessage('min', `Parameter "${paramName}" must be greater than ${rule.min}.`)
        return normalize
      }
      if (hasMax) {
        normalize.validate = (val: number) => val <= rule.max
        normalize.message = getErrorMessage('max', `Parameter "${paramName}" must be less than ${rule.max}.`)
        return normalize
      }
      return
    }

    if (rule.type === 'string') {
      if (typeof value !== 'string') {
        normalize.validate = () => false
        normalize.message = getErrorMessage('type', `Parameter "${paramName}" must be string`)
        return normalize
      }

      if (rule.maxLength) {
        normalize.validate = (val: string, rule: { maxLength: number }) => val.length <= rule.maxLength
        normalize.message = getErrorMessage('maxLength', `Parameter "${paramName}" must be ${rule.maxLength} characters long.`)
        return normalize
      }
      return
    }

    if (rule.type === 'boolean') {
      normalize.validate = (val: any) => typeof val === 'boolean'
      return normalize
    }
  }

  for (const paramName in schema) {
    let value = validatedParams[paramName]
    const rule = schema[paramName]

    // 处理默认值
    if (value === undefined && rule.default !== undefined) {
      value = validatedParams[paramName] = rule.default
    }
    const res = normalizeRule(rule, paramName, value)

    if (!res) continue

    const validationResult = res.validate(value, rule)
    if (validationResult !== true) {
      addError(res.message)
      break
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    data: errors.length === 0 ? validatedParams : undefined,
  }
}
