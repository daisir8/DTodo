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
    <view v-if="titles.length > 0" class="calendar-day__titles">
      <text
        v-for="(t, i) in titles"
        :key="i"
        class="calendar-day__title"
        :style="{ color: colors[i % colors.length] }"
      >{{ t }}</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  day: { type: Object, required: true },
  selectedDate: { type: String, default: '' },
  titles: { type: Array, default: () => [] }
})

defineEmits(['select', 'dblclick'])

const colors = ['#e67e22', '#e74c3c', '#2980b9', '#27ae60', '#8e44ad', '#c0392b']

const dayNumber = computed(() => {
  const parts = props.day.date.split('-')
  return parseInt(parts[2], 10)
})

const isSelected = computed(() => props.day.date === props.selectedDate)
</script>

<style scoped>
.calendar-day {
  height: 200rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border: 2px solid transparent;
  position: relative;
  font-weight: 800;
  transition: all 0.1s ease;
  padding: 8rpx 10rpx;
  overflow: hidden;
}

.calendar-day--current-month {
  color: var(--nb-black);
}

.calendar-day--other-month {
  color: #ccc;
}

.calendar-day--today {
  background-color: var(--nb-yellow-light);
  border-color: var(--nb-black);
}

.calendar-day--selected {
  background-color: var(--nb-pink-light);
  border-color: var(--nb-black);
  box-shadow: var(--nb-shadow-sm);
  transform: scale(1.03);
  z-index: 2;
}

.calendar-day--selected.calendar-day--today {
  background-color: var(--nb-yellow);
}

.calendar-day:active {
  transform: scale(0.95);
}

.calendar-day__number {
  font-size: 28rpx;
  line-height: 1.3;
  margin-bottom: 4rpx;
  font-weight: 800;
  flex-shrink: 0;
}

.calendar-day__titles {
  display: flex;
  flex-direction: column;
  gap: 3rpx;
  width: 100%;
  overflow: hidden;
  flex: 1;
}

.calendar-day__title {
  font-size: 20rpx;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.4;
}
</style>
