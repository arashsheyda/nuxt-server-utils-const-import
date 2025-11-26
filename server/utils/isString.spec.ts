import { describe, it } from 'vitest'
import { isString } from './isString'

describe('isString util', () => {
  it('should return true for string username', () => {
    const result = isString()
    console.log('Result of isString:', result)
  })
})