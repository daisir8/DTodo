/**
 * 存储和 UUID 工具
 */

const STORAGE_KEY = 'dtodo_todos'

/**
 * 生成 UUID v4
 */
export function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * 从本地存储加载 todos
 */
export function loadTodos() {
  try {
    const raw = uni.getStorageSync(STORAGE_KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (data && Array.isArray(data.todos)) {
        return data.todos
      }
    }
  } catch (e) {
    console.error('加载数据失败:', e)
  }
  return []
}

/**
 * 保存 todos 到本地存储
 */
export function saveTodos(todos) {
  try {
    uni.setStorageSync(STORAGE_KEY, JSON.stringify({ todos, version: 1 }))
  } catch (e) {
    console.error('保存数据失败:', e)
  }
}
