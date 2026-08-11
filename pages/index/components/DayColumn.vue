<template>
  <view class="day-column">
    <view class="day-column__header">
      <text class="day-column__date">{{ formattedDate }}</text>
      <view class="nb-btn day-column__add-btn" @click="$emit('create')">+ New Todo</view>
    </view>

    <view v-if="filteredTodos.length === 0" class="day-column__empty">
      <text class="day-column__empty-text">No todos for this day</text>
    </view>

    <TodoItem
      v-for="(todo, idx) in filteredTodos"
      :key="todo.id"
      :todo="todo"
      :index="idx"
      @view="(todo) => $emit('view', todo)"
      @toggle="(id) => $emit('toggle', id)"
    />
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

defineEmits(['create', 'view', 'toggle'])

const formattedDate = computed(() => {
  if (!props.selectedDate) return 'Select a date'
  const date = parseDate(props.selectedDate)
  const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }
  return date.toLocaleDateString('en-US', options)
})

const filteredTodos = computed(() => {
  let result = props.todos.filter(t => t.date === props.selectedDate)
  if (props.searchQuery.trim()) {
    const q = props.searchQuery.toLowerCase().trim()
    result = result.filter(t => t.title.toLowerCase().includes(q))
  }
  // 未完成的在前，完成的在后，按创建时间排序
  return result.slice().sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return a.createdAt - b.createdAt
  })
})
</script>

<style scoped>
.day-column {
  border: var(--nb-border);
  box-shadow: var(--nb-shadow);
  background: #fff;
  padding: 14px;
  border-radius: var(--nb-radius);
}

.day-column__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: var(--nb-border);
}

.day-column__date {
  font-size: 18px;
  font-weight: 800;
}

.day-column__add-btn {
  background-color: var(--nb-yellow);
  font-size: 12px;
  padding: 6px 14px;
}

.day-column__empty {
  text-align: center;
  padding: 30px 0;
}

.day-column__empty-text {
  font-weight: 600;
  color: #bbb;
  font-size: 14px;
}
</style>
