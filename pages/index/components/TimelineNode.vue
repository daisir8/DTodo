<template>
  <view class="timeline-node">
    <!-- 时间线连接部分 -->
    <view class="timeline-node__rail">
      <view class="timeline-node__dot" :style="{ backgroundColor: dotColor }"></view>
      <view v-if="!isLast" class="timeline-node__line"></view>
    </view>

    <!-- 内容卡片 -->
    <view
      class="timeline-node__card nb-card"
      :class="{ 'timeline-node__card--completed': todo.completed }"
      :style="{ borderLeftColor: dotColor }"
      @click="$emit('view', todo)"
    >
      <view class="timeline-node__header">
        <view class="timeline-node__time" v-if="todo.time" :style="{ backgroundColor: timeBgColor }">
          {{ todo.time }}
        </view>
        <view class="timeline-node__date" v-if="showDate" :style="{ backgroundColor: dateBgColor }">
          {{ todo.date }}
        </view>
      </view>
      <text class="timeline-node__title" :class="{ 'timeline-node__title--completed': todo.completed }">
        {{ todo.title }}
      </text>
      <text v-if="todo.body" class="timeline-node__body">{{ truncatedBody }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  todo: { type: Object, required: true },
  index: { type: Number, default: 0 },
  isLast: { type: Boolean, default: false },
  showDate: { type: Boolean, default: false }
})

defineEmits(['view'])

const colors = ['#FFD700', '#FF6B9D', '#4ECDC4', '#7BC67E', '#B388FF', '#FF8A65']
const lightColors = ['#FFF3B0', '#FFD4E2', '#C2F0ED', '#D4EDD5', '#E8DEFF', '#FFD8CB']

const dotColor = computed(() => props.todo.completed ? '#aaa' : colors[props.index % colors.length])
const timeBgColor = computed(() => lightColors[props.index % lightColors.length])
const dateBgColor = computed(() => 'var(--nb-purple-light)')

const truncatedBody = computed(() => {
  if (!props.todo.body) return ''
  return props.todo.body.length > 50 ? props.todo.body.slice(0, 50) + '...' : props.todo.body
})
</script>

<style scoped>
.timeline-node {
  display: flex;
  gap: 12px;
}

.timeline-node__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 24px;
  flex-shrink: 0;
  padding-top: 16px;
}

.timeline-node__dot {
  width: 14px;
  height: 14px;
  border: 3px solid var(--nb-black);
  flex-shrink: 0;
}

.timeline-node__line {
  width: 3px;
  flex: 1;
  min-height: 20px;
  background-color: var(--nb-black);
  margin-top: 4px;
}

.timeline-node__card {
  flex: 1;
  padding: 12px;
  margin-bottom: 10px;
  border-left-width: 5px;
  border-left-style: solid;
  cursor: pointer;
  transition: all 0.1s ease;
}

.timeline-node__card--completed {
  opacity: 0.5;
  background-color: #f5f5f5;
}

.timeline-node__header {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.timeline-node__time {
  font-weight: 800;
  font-size: 11px;
  padding: 2px 8px;
  border: 2px solid var(--nb-black);
}

.timeline-node__date {
  font-weight: 800;
  font-size: 11px;
  padding: 2px 8px;
  border: 2px solid var(--nb-black);
}

.timeline-node__title {
  display: block;
  font-weight: 800;
  font-size: 15px;
  margin-bottom: 4px;
}

.timeline-node__title--completed {
  text-decoration: line-through;
}

.timeline-node__body {
  font-size: 12px;
  color: #888;
  font-weight: 500;
  line-height: 1.4;
}

.timeline-node__card:active {
  transform: translate(3px, 3px);
  box-shadow: 0px 0px 0 var(--nb-black);
}
</style>
