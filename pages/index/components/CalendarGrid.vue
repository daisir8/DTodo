<template>
  <view class="calendar-grid">
    <!-- 星期标题 -->
    <view class="calendar-grid__row">
      <view v-for="d in weekDays" :key="d" class="calendar-grid__weekday">
        {{ d }}
      </view>
    </view>
    <!-- 日期格子 -->
    <view class="calendar-grid__body">
      <view v-for="(day, index) in grid" :key="index" class="calendar-grid__cell">
        <CalendarDay
          :day="day"
          :selectedDate="selectedDate"
          :titles="getTitlesForDate(day.date)"
          @select="(date) => $emit('selectDate', date)"
          @dblclick="(date) => $emit('dblclickDate', date)"
        />
      </view>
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

const weekDays = ['日', '一', '二', '三', '四', '五', '六']

const grid = computed(() => buildCalendarGrid(props.year, props.month))

const dateTitlesMap = computed(() => {
  const map = {}
  for (const todo of props.todos) {
    if (todo.date) {
      if (!map[todo.date]) map[todo.date] = []
      map[todo.date].push(todo.title)
    }
  }
  return map
})

function getTitlesForDate(date) {
  const titles = dateTitlesMap.value[date] || []
  return titles.slice(0, 3)
}
</script>

<style scoped>
.calendar-grid {
  margin-bottom: var(--nb-gap);
}

.calendar-grid__row {
  display: flex;
}

.calendar-grid__weekday {
  flex: 1;
  text-align: center;
  font-weight: 800;
  font-size: 24rpx;
  color: #888;
  padding: 6rpx 0;
}

.calendar-grid__body {
  display: flex;
  flex-wrap: wrap;
}

.calendar-grid__cell {
  width: calc(100% / 7);
}
</style>
