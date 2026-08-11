<template>
  <view class="timeline-overlay">
    <!-- Header -->
    <view class="timeline-header">
      <view class="timeline-header__left">
        <view class="nb-btn" @click="$emit('close')">← Back</view>
        <text class="timeline-header__title">Timeline</text>
      </view>
      <view class="timeline-header__toggle">
        <view
          class="timeline-toggle-btn"
          :class="{ 'timeline-toggle-btn--active': !showAllDays }"
          @click="showAllDays = false"
        >Day</view>
        <view
          class="timeline-toggle-btn"
          :class="{ 'timeline-toggle-btn--active': showAllDays }"
          @click="showAllDays = true"
        >All</view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-if="displayTodos.length === 0" class="timeline-empty">
      <text class="timeline-empty__text">No todos with time set</text>
      <text class="timeline-empty__hint">Add time to your todos to see them on the timeline</text>
    </view>

    <!-- 时间线 -->
    <scroll-view class="timeline-scroll" scroll-y>
      <view class="timeline-list">
        <template v-for="(group, gIdx) in groupedTodos" :key="group.date">
          <!-- 日期分隔线 -->
          <view v-if="showAllDays" class="timeline-date-divider">
            <view class="timeline-date-divider__line"></view>
            <view class="timeline-date-divider__badge">{{ group.date }}</view>
            <view class="timeline-date-divider__line"></view>
          </view>

          <TimelineNode
            v-for="(todo, tIdx) in group.todos"
            :key="todo.id"
            :todo="todo"
            :index="gIdx * 100 + tIdx"
            :isLast="gIdx === groupedTodos.length - 1 && tIdx === group.todos.length - 1"
            :showDate="showAllDays"
            @view="(todo) => $emit('viewTodo', todo)"
          />
        </template>
      </view>

      <view class="timeline-spacer"></view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import TimelineNode from './TimelineNode.vue'

const props = defineProps({
  date: { type: String, default: '' },
  todos: { type: Array, default: () => [] }
})

defineEmits(['close', 'viewTodo'])

const showAllDays = ref(false)

// 只显示有时间且未删除的 todo，按日期和时间排序
const displayTodos = computed(() => {
  let result = props.todos.filter(t => t.time)
  if (!showAllDays.value && props.date) {
    result = result.filter(t => t.date === props.date)
  }
  return result.slice().sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    if (a.time !== b.time) return a.time.localeCompare(b.time)
    return a.createdAt - b.createdAt
  })
})

// 按日期分组
const groupedTodos = computed(() => {
  const groups = []
  let currentDate = null
  let currentGroup = null
  for (const todo of displayTodos.value) {
    if (todo.date !== currentDate) {
      currentGroup = { date: todo.date, todos: [] }
      groups.push(currentGroup)
      currentDate = todo.date
    }
    currentGroup.todos.push(todo)
  }
  return groups
})
</script>

<style scoped>
.timeline-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--nb-bg);
  z-index: 200;
  display: flex;
  flex-direction: column;
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: var(--nb-border);
  background: #fff;
  flex-shrink: 0;
}

.timeline-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.timeline-header__title {
  font-size: 20px;
  font-weight: 800;
}

.timeline-header__toggle {
  display: flex;
  border: var(--nb-border);
}

.timeline-toggle-btn {
  padding: 6px 16px;
  font-weight: 800;
  font-size: 13px;
  cursor: pointer;
  background: #fff;
  border-right: 2px solid var(--nb-black);
}

.timeline-toggle-btn:last-child {
  border-right: none;
}

.timeline-toggle-btn--active {
  background: var(--nb-yellow);
}

.timeline-toggle-btn:active {
  background: var(--nb-yellow);
}

.timeline-scroll {
  flex: 1;
  overflow-y: auto;
}

.timeline-list {
  padding: 20px 16px;
}

.timeline-date-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 16px;
  padding-left: 24px;
}

.timeline-date-divider__line {
  flex: 1;
  height: 3px;
  background: var(--nb-black);
}

.timeline-date-divider__badge {
  font-weight: 800;
  font-size: 13px;
  padding: 4px 14px;
  border: var(--nb-border);
  background: var(--nb-purple-light);
  white-space: nowrap;
}

.timeline-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.timeline-empty__text {
  font-size: 18px;
  font-weight: 800;
  color: #ccc;
}

.timeline-empty__hint {
  font-size: 13px;
  font-weight: 600;
  color: #ddd;
}

.timeline-spacer {
  height: 40px;
}
</style>
