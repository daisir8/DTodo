<template>
  <view class="calendar-header">
    <view class="calendar-header__nav">
      <view class="nb-btn" @click="$emit('prevMonth')">◀</view>
      <text class="calendar-header__title">{{ title }}</text>
      <view class="nb-btn" @click="$emit('nextMonth')">▶</view>
    </view>
    <view class="nb-btn calendar-header__today" @click="$emit('goToday')">Today</view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true }
})

defineEmits(['prevMonth', 'nextMonth', 'goToday'])

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const title = computed(() => `${monthNames[props.month]} ${props.year}`)
</script>

<style scoped>
.calendar-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.calendar-header__nav {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  justify-content: center;
}

.calendar-header__title {
  font-size: 22px;
  font-weight: 800;
  min-width: 200px;
  text-align: center;
  letter-spacing: -0.5px;
}

.calendar-header__today {
  font-size: 12px;
  padding: 4px 20px;
}
</style>
