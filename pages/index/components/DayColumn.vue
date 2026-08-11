<template>
  <view class="day-panel-overlay" @click="$emit('close')">
    <view class="day-panel" @click.stop>
      <!-- 拖拽条 -->
      <view class="day-panel__handle">
        <view class="day-panel__handle-bar"></view>
      </view>

      <view class="day-panel__header">
        <text class="day-panel__date">{{ formattedDate }}</text>
        <view class="nb-btn day-panel__add-btn" @click="$emit('create')">+ 新建</view>
      </view>

      <scroll-view class="day-panel__list" scroll-y>
        <view v-if="filteredTodos.length === 0" class="day-panel__empty">
          <text class="day-panel__empty-text">{{ searchQuery ? '没有匹配的待办' : '这一天还没有待办' }}</text>
        </view>

        <TodoItem
          v-for="(todo, idx) in filteredTodos"
          :key="todo.id"
          :todo="todo"
          :index="idx"
          @view="(todo) => $emit('view', todo)"
          @toggle="(id) => $emit('toggle', id)"
        />
        <view class="day-panel__spacer"></view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { parseDate } from '@/utils/dateUtils.js'
import TodoItem from './TodoItem.vue'

const props = defineProps({
  selectedDate: { type: String, default: '' },
  todos: { type: Array, default: () => [] },
  searchQuery: { type: String, default: '' }
})

defineEmits(['create', 'view', 'toggle', 'close'])

const weekDayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const formattedDate = computed(() => {
  if (!props.selectedDate) return '请选择日期'
  const date = parseDate(props.selectedDate)
  const m = date.getMonth() + 1
  const d = date.getDate()
  const w = weekDayNames[date.getDay()]
  return `${m}月${d}日 ${w}`
})

const filteredTodos = computed(() => {
  let result = props.todos.filter(t => t.date === props.selectedDate)
  if (props.searchQuery.trim()) {
    const q = props.searchQuery.toLowerCase().trim()
    result = result.filter(t => t.title.toLowerCase().includes(q))
  }
  return result.slice().sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return a.createdAt - b.createdAt
  })
})
</script>

<style scoped>
.day-panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.4);
  z-index: 50;
  display: flex;
  align-items: flex-end;
}

.day-panel {
  width: 100%;
  max-height: 75vh;
  background: #fff;
  border-top: var(--nb-border);
  box-shadow: 0 -5px 0 var(--nb-black);
  display: flex;
  flex-direction: column;
  border-radius: var(--nb-radius);
  box-sizing: border-box;
}

.day-panel__handle {
  display: flex;
  justify-content: center;
  padding: 10px 0 4px;
}

.day-panel__handle-bar {
  width: 50px;
  height: 5px;
  background: var(--nb-black);
  opacity: 0.3;
}

.day-panel__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px 10px;
  border-bottom: var(--nb-border);
  flex-shrink: 0;
}

.day-panel__date {
  font-size: 20px;
  font-weight: 800;
}

.day-panel__add-btn {
  background-color: var(--nb-yellow);
  font-size: 13px;
  padding: 6px 16px;
}

.day-panel__list {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
}

.day-panel__empty {
  text-align: center;
  padding: 40px 0;
}

.day-panel__empty-text {
  font-weight: 600;
  color: #bbb;
  font-size: 15px;
}

.day-panel__spacer {
  height: 20px;
}
</style>
