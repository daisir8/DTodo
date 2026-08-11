<template>
  <view
    class="calendar-day"
    :class="{
      'calendar-day--current-month': day.isCurrentMonth,
      'calendar-day--other-month': !day.isCurrentMonth,
      'calendar-day--today': day.isToday,
      'calendar-day--selected': isSelected
    }"
    @click="$emit('select', day.date)"
    @dblclick="$emit('dblclick', day.date)"
  >
    <text class="calendar-day__number">{{ dayNumber }}</text>
    <view v-if="dots.length > 0" class="calendar-day__dots">
      <view
        v-for="(dot, i) in dots"
        :key="i"
        class="calendar-day__dot"
        :style="{ backgroundColor: dot }"
      />
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  day: { type: Object, required: true },
  selectedDate: { type: String, default: '' },
  dots: { type: Array, default: () => [] } // 颜色数组
})

defineEmits(['select', 'dblclick'])

const dayNumber = computed(() => {
  const parts = props.day.date.split('-')
  return parseInt(parts[2], 10)
})

const isSelected = computed(() => props.day.date === props.selectedDate)
</script>

<style scoped>
.calendar-day {
  height: 80rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  position: relative;
  font-weight: 800;
  font-size: 26rpx;
  transition: all 0.1s ease;
}

.calendar-day--current-month {
  color: var(--nb-black);
}

.calendar-day--other-month {
  color: #ccc;
}

.calendar-day--today {
  background-color: var(--nb-yellow);
  border-color: var(--nb-black);
}

.calendar-day--selected {
  background-color: var(--nb-pink-light);
  border-color: var(--nb-black);
  box-shadow: var(--nb-shadow-sm);
  transform: scale(1.05);
  z-index: 1;
}

.calendar-day--selected.calendar-day--today {
  background-color: var(--nb-yellow);
}

.calendar-day:active {
  transform: scale(0.92);
}

.calendar-day__number {
  line-height: 1;
}

.calendar-day__dots {
  display: flex;
  gap: 3px;
  margin-top: 3px;
}

.calendar-day__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  border: 1px solid var(--nb-black);
}
</style>
