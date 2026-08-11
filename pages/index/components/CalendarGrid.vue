<template>
  <view class="calendar-grid">
    <!-- 星期标题 -->
    <view class="calendar-grid__weekdays">
      <view v-for="d in weekDays" :key="d" class="calendar-grid__weekday">
        {{ d }}
      </view>
    </view>
    <!-- 日期格子 -->
    <view class="calendar-grid__body">
      <CalendarDay
        v-for="(day, index) in grid"
        :key="index"
        :day="day"
        :selectedDate="selectedDate"
        :dots="getDotsForDate(day.date)"
        @select="(date) => $emit('selectDate', date)"
        @dblclick="(date) => $emit('dblclickDate', date)"
      />
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { buildCalendarGrid } from '@/utils/dateUtils.js'
import CalendarDay from './CalendarDay.vue'

const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true },
  selectedDate: { type: String, default: '' },
  todos: { type: Array, default: () => [] }
})

defineEmits(['selectDate', 'dblclickDate'])

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const grid = computed(() => buildCalendarGrid(props.year, props.month))

// 日期到颜色 dots 的映射
const dateColorMap = computed(() => {
  const map = {}
  const colors = ['#FFD700', '#FF6B9D', '#4ECDC4', '#7BC67E', '#B388FF', '#FF8A65']
  for (const todo of props.todos) {
    if (todo.date && !map[todo.date]) {
      map[todo.date] = new Set()
    }
    if (todo.date) {
      // 根据该日期 todo 数量分配颜色
      const idx = map[todo.date].size % colors.length
      map[todo.date].add(colors[idx])
    }
  }
  // 转换为数组，最多3个 dot
  const result = {}
  for (const [date, colorSet] of Object.entries(map)) {
    result[date] = Array.from(colorSet).slice(0, 3)
  }
  return result
})

function getDotsForDate(date) {
  return dateColorMap.value[date] || []
}
</script>

<style scoped>
.calendar-grid {
  margin-bottom: var(--nb-gap);
}

.calendar-grid__weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  margin-bottom: 4px;
}

.calendar-grid__weekday {
  text-align: center;
  font-weight: 800;
  font-size: 12px;
  text-transform: uppercase;
  color: #888;
  padding: 4px 0;
}

.calendar-grid__body {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
}
</style>
