/**
 * 日期工具函数
 */

/**
 * 格式化 Date 为 YYYY-MM-DD 字符串
 */
export function formatDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * 解析 YYYY-MM-DD 为 Date 对象
 */
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/**
 * 获取某个月的天数
 */
export function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}

/**
 * 获取某个月第一天是星期几（0=周日, 6=周六）
 */
export function firstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

/**
 * 生成日历网格数据（6行×7列）
 * 返回 { date: "YYYY-MM-DD", isCurrentMonth: boolean, isToday: boolean }[]
 */
export function buildCalendarGrid(year, month) {
  const today = formatDate(new Date())
  const totalDays = daysInMonth(year, month)
  const startDay = firstDayOfMonth(year, month)
  const grid = []

  // 上月填充
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear = month === 0 ? year - 1 : year
  const prevDays = daysInMonth(prevYear, prevMonth)
  for (let i = startDay - 1; i >= 0; i--) {
    const d = prevDays - i
    grid.push({
      date: `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      isCurrentMonth: false,
      isToday: false
    })
  }

  // 当月
  for (let d = 1; d <= totalDays; d++) {
    const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    grid.push({
      date,
      isCurrentMonth: true,
      isToday: date === today
    })
  }

  // 下月填充
  const remaining = 42 - grid.length
  const nextMonth = month === 11 ? 0 : month + 1
  const nextYear = month === 11 ? year + 1 : year
  for (let d = 1; d <= remaining; d++) {
    grid.push({
      date: `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      isCurrentMonth: false,
      isToday: false
    })
  }

  return grid
}

/**
 * 获取 YYYY-MM-DD 字符串
 */
export function todayStr() {
  return formatDate(new Date())
}
