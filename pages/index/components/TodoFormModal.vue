<template>
  <view class="modal-overlay" @click="$emit('close')">
    <view class="modal-content nb-card" @click.stop>
      <view class="modal-header">
        <text class="modal-title">{{ isEdit ? 'Edit Todo' : 'New Todo' }}</text>
        <view class="nb-btn modal-close-btn" @click="$emit('close')">✕</view>
      </view>

      <view class="form-group">
        <text class="form-label">Title *</text>
        <input
          class="form-input"
          type="text"
          placeholder="What needs to be done?"
          v-model="form.title"
          placeholder-style="color: #ccc; font-weight: 600;"
        />
      </view>

      <view class="form-group">
        <text class="form-label">Body</text>
        <textarea
          class="form-textarea"
          placeholder="Add details..."
          v-model="form.body"
          placeholder-style="color: #ccc; font-weight: 600;"
        />
      </view>

      <view class="form-row">
        <view class="form-group form-group--half">
          <text class="form-label">Date</text>
          <input
            class="form-input"
            type="text"
            placeholder="YYYY-MM-DD"
            v-model="form.date"
            @change="onDateInput"
            placeholder-style="color: #ccc; font-weight: 600;"
          />
        </view>
        <view class="form-group form-group--half">
          <text class="form-label">Time (optional)</text>
          <input
            class="form-input"
            type="text"
            placeholder="HH:mm"
            v-model="form.time"
            @change="onTimeInput"
            placeholder-style="color: #ccc; font-weight: 600;"
          />
        </view>
      </view>

      <view v-if="error" class="form-error">{{ error }}</view>

      <view class="modal-actions">
        <view class="nb-btn modal-cancel-btn" @click="$emit('close')">Cancel</view>
        <view
          class="nb-btn modal-save-btn"
          @click="handleSave"
        >{{ isEdit ? 'Update' : 'Create' }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { reactive, computed } from 'vue'

const props = defineProps({
  todo: { type: Object, default: null },
  defaultDate: { type: String, default: '' }
})

const emit = defineEmits(['close', 'save'])

const isEdit = computed(() => !!props.todo)

const form = reactive({
  title: props.todo ? props.todo.title : '',
  body: props.todo ? (props.todo.body || '') : '',
  date: props.todo ? props.todo.date : props.defaultDate,
  time: props.todo ? (props.todo.time || '') : ''
})

const error = reactive({ value: '' })

function onDateInput(e) {
  form.date = e.detail.value || ''
}

function onTimeInput(e) {
  form.time = e.detail.value || ''
}

function handleSave() {
  const title = form.title.trim()
  if (!title) {
    error.value = 'Title is required'
    return
  }
  const date = form.date.trim()
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    error.value = 'Valid date (YYYY-MM-DD) is required'
    return
  }
  const time = form.time.trim()
  if (time && !/^\d{2}:\d{2}$/.test(time)) {
    error.value = 'Time must be in HH:mm format or leave it empty'
    return
  }
  error.value = ''
  emit('save', {
    title,
    body: form.body.trim(),
    date,
    time: time || ''
  })
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  z-index: 100;
  padding: 60px 16px 0;
}

.modal-content {
  width: 100%;
  max-width: 480px;
  padding: 20px;
  background: #fff;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: var(--nb-border);
}

.modal-title {
  font-size: 20px;
  font-weight: 800;
}

.modal-close-btn {
  padding: 4px 10px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 14px;
  flex: 1;
}

.form-group--half {
  flex: 1;
}

.form-row {
  display: flex;
  gap: 10px;
}

.form-label {
  display: block;
  font-weight: 800;
  font-size: 13px;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-input {
  width: 100%;
  height: 42px;
  border: var(--nb-border);
  padding: 0 12px;
  font-size: 15px;
  font-weight: 600;
  font-family: var(--nb-font);
  background: #fff;
  border-radius: var(--nb-radius);
  box-shadow: var(--nb-shadow-sm);
  outline: none;
}

.form-textarea {
  width: 100%;
  height: 100px;
  border: var(--nb-border);
  padding: 10px 12px;
  font-size: 15px;
  font-weight: 600;
  font-family: var(--nb-font);
  background: #fff;
  border-radius: var(--nb-radius);
  box-shadow: var(--nb-shadow-sm);
  outline: none;
  resize: vertical;
}

.form-error {
  color: var(--nb-pink);
  font-weight: 800;
  font-size: 13px;
  margin-bottom: 10px;
  padding: 8px;
  background: var(--nb-pink-light);
  border: 2px solid var(--nb-pink);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
  padding-top: 14px;
  border-top: var(--nb-border);
}

.modal-cancel-btn {
  background: #fff;
}

.modal-save-btn {
  background-color: var(--nb-green);
}
</style>
