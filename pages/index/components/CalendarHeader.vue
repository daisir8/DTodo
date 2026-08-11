<template>
  <view class="calendar-header">
    <view class="calendar-header__nav">
      <view class="nb-btn" @click="$emit('prevMonth')">◀</view>
      <text class="calendar-header__title">{{ title }}</text>
      <view class="nb-btn" @click="$emit('nextMonth')">▶</view>
    </view>
    <view class="nb-btn calendar-header__today" @click="$emit('goToday')">今天</view>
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
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月'
]

const title = computed(() => `${props.year}年 ${monthNames[props.month]}`)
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
  min-width: 220px;
  text-align: center;
}

.calendar-header__today {
  font-size: 12px;
  padding: 4px 20px;
}
</style>
