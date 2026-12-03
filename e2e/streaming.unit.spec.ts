import { expect, test } from '@playwright/test'
import { concurrent4kStreams, downloadSeconds, formatDuration } from '../src/utils/streaming.ts'

test.describe('estimativas de uso', () => {
  test('telas em 4K simultâneas por velocidade', () => {
    expect(concurrent4kStreams(300)).toBe(12)
    expect(concurrent4kStreams(600)).toBe(24)
    expect(concurrent4kStreams(900)).toBe(36)
    expect(concurrent4kStreams(24)).toBe(0)
  })

  test('tempo de download em segundos (1 GB = 8.000 Mb)', () => {
    expect(downloadSeconds(4, 300)).toBeCloseTo(106.67, 2)
    expect(downloadSeconds(50, 900)).toBeCloseTo(444.44, 2)
    expect(() => downloadSeconds(4, 0)).toThrow(RangeError)
  })

  test('formata durações de forma legível', () => {
    expect(formatDuration(0.2)).toBe('1 s')
    expect(formatDuration(53.3)).toBe('53 s')
    expect(formatDuration(59.6)).toBe('1 min')
    expect(formatDuration(106.67)).toBe('2 min')
    expect(formatDuration(1333.3)).toBe('22 min')
    expect(formatDuration(3600)).toBe('1 h')
    expect(formatDuration(3900)).toBe('1 h 5 min')
  })
})
