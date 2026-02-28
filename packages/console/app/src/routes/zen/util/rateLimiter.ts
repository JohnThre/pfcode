export function getRetryAfterDay(now: number): number {
  const d = new Date(now)
  const next = Date.UTC(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate() + 1,
    0,
    0,
    0,
    0
  )
  return Math.ceil((next - now) / 1000)
}

export function getRetryAfterHour(
  rows: { interval: string; count: number }[],
  intervals: string[],
  limit: number,
  now: number
): number {
  const byInterval = new Map(rows.map((r) => [r.interval, r.count]))
  const offsetInHourSeconds = (now % 3_600_000) / 1000
  let running = intervals.reduce((s, i) => s + (byInterval.get(i) ?? 0), 0)
  let dropped = 0
  for (let i = intervals.length - 1; i >= 0 && running >= limit; i--) {
    running -= byInterval.get(intervals[i]) ?? 0
    dropped++
  }
  const hours = dropped || 1
  return Math.ceil(hours * 3600 - offsetInHourSeconds)
}
