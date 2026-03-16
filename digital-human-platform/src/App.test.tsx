import { describe, it, expect } from 'vitest'

describe('Basic Tests', () => {
  it('should run basic test', () => {
    expect(1 + 1).toBe(2)
  })

  it('should test string operations', () => {
    expect('hello world').toContain('world')
  })
})
