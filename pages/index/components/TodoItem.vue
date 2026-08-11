<template>
  <view
    class="todo-item nb-card"
    :class="{ 'todo-item--completed': todo.completed }"
    :style="{ borderColor: borderColor }"
    @click="$emit('view', todo)"
  >
    <view class="todo-item__left">
      <!-- 自定义复选框 -->
      <view
        class="todo-item__checkbox"
        :class="{ 'todo-item__checkbox--checked': todo.completed }"
        @click.stop="$emit('toggle', todo.id)"
      >
        <text v-if="todo.completed" class="todo-item__checkmark">✓</text>
      </view>
      <view class="todo-item__content">
        <text class="todo-item__title">{{ todo.title }}</text>
        <text v-if="todo.body" class="todo-item__body-preview">{{ truncatedBody }}</text>
      </view>
    </view>
    <view v-if="todo.time" class="todo-item__time-badge" :style="{ backgroundColor: badgeBgColor }">
      {{ todo.time }}
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  todo: { type: Object, required: true },
  index: { type: Number, default: 0 }
})

defineEmits(['view', 'toggle'])

const colors = ['#FFD700', '#FF6B9D', '#4ECDC4', '#7BC67E', '#B388FF', '#FF8A65']
const lightColors = ['#FFF3B0', '#FFD4E2', '#C2F0ED', '#D4EDD5', '#E8DEFF', '#FFD8CB']

const borderColor = computed(() => colors[props.index % colors.length])
const badgeBgColor = computed(() => lightColors[props.index % lightColors.length])

const truncatedBody = computed(() => {
  if (!props.todo.body) return ''
  return props.todo.body.length > 30 ? props.todo.body.slice(0, 30) + '...' : props.todo.body
})
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  transition: all 0.1s ease;
  border-left-width: 6px;
  border-left-style: solid;
  margin-bottom: var(--nb-gap);
  box-sizing: border-box;
}

.todo-item--completed {
  opacity: 0.5;
  background-color: #f0f0f0;
}

.todo-item--completed .todo-item__title {
  text-decoration: line-through;
}

.todo-item__left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.todo-item__checkbox {
  width: 24px;
  height: 24px;
  border: var(--nb-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  background: #fff;
  font-weight: 800;
}

.todo-item__checkbox--checked {
  background-color: var(--nb-green);
}

.todo-item__checkmark {
  color: #fff;
  font-size: 16px;
  font-weight: 800;
}

.todo-item__content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.todo-item__title {
  font-weight: 800;
  font-size: 15px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-item__body-preview {
  font-size: 12px;
  color: #888;
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-item__time-badge {
  font-weight: 800;
  font-size: 12px;
  padding: 3px 8px;
  border: 2px solid var(--nb-black);
  flex-shrink: 0;
  margin-left: 8px;
  border-radius: var(--nb-radius);
}
</style>
