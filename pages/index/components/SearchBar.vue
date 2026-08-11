<template>
  <view class="search-bar">
    <view class="search-bar__input-wrap">
      <text class="search-bar__icon">🔍</text>
      <input
        class="search-bar__input"
        type="text"
        placeholder="Search todos..."
        :value="modelValue"
        @input="onInput"
        placeholder-style="color: #bbb; font-weight: 600;"
      />
      <view v-if="modelValue" class="search-bar__clear" @click="clear">✕</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

let debounceTimer = null

function onInput(e) {
  const val = e.detail.value || ''
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    emit('update:modelValue', val)
  }, 150)
}

function clear() {
  emit('update:modelValue', '')
}
</script>

<style scoped>
.search-bar {
  margin-bottom: var(--nb-gap);
}

.search-bar__input-wrap {
  display: flex;
  align-items: center;
  border: var(--nb-border);
  box-shadow: var(--nb-shadow);
  background: #fff;
  padding: 0 14px;
  border-radius: var(--nb-radius);
}

.search-bar__icon {
  font-size: 16px;
  margin-right: 8px;
}

.search-bar__input {
  flex: 1;
  height: 44px;
  font-size: 15px;
  font-weight: 600;
  background: transparent;
  border: none;
  outline: none;
  font-family: var(--nb-font);
  color: var(--nb-black);
}

.search-bar__clear {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  border-radius: 50%;
  background: #eee;
}
</style>
