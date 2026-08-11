<template>
  <view class="modal-overlay" @click="$emit('close')">
    <view class="modal-content nb-card" @click.stop>
      <view class="modal-header">
        <text class="modal-title">{{ isEdit ? '编辑待办' : '新建待办' }}</text>
        <view class="nb-btn modal-close-btn" @click="$emit('close')">✕</view>
      </view>

      <view class="form-group">
        <text class="form-label">标题 *</text>
        <input
          class="form-input"
          type="text"
          placeholder="要做什么？"
          :value="formTitle"
          @input="formTitle = $event.detail.value"
          placeholder-style="color: #ccc; font-weight: 600;"
        />
      </view>

      <view class="form-group">
        <text class="form-label">详情</text>
        <textarea
          class="form-textarea"
          placeholder="添加详细描述..."
          :value="formBody"
          @input="formBody = $event.detail.value"
          placeholder-style="color: #ccc; font-weight: 600;"
        />
      </view>

      <view class="form-row">
        <view class="form-group form-group--half">
          <text class="form-label">日期</text>
          <input
            class="form-input"
            type="text"
            placeholder="YYYY-MM-DD"
            :value="formDate"
            @input="formDate = $event.detail.value"
            placeholder-style="color: #ccc; font-weight: 600;"
          />
        </view>
        <view class="form-group form-group--half">
          <text class="form-label">时间（可选）</text>
          <input
            class="form-input"
            type="text"
            placeholder="HH:mm"
            :value="formTime"
            @input="formTime = $event.detail.value"
            placeholder-style="color: #ccc; font-weight: 600;"
          />
        </view>
      </view>

      <view v-if="errorMsg" class="form-error">{{ errorMsg }}</view>

      <view class="modal-actions">
        <view class="nb-btn modal-cancel-btn" @click="$emit('close')">取消</view>
        <view
          class="nb-btn modal-save-btn"
          @click="handleSave"
        >{{ isEdit ? '更新' : '创建' }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  todo: { type: Object, default: null },
  defaultDate: { type: String, default: '' }
})

const emit = defineEmits(['close', 'save'])

const isEdit = computed(() => !!props.todo)

const formTitle = ref(props.todo ? props.todo.title : '')
const formBody = ref(props.todo ? (props.todo.body || '') : '')
const formDate = ref(props.todo ? props.todo.date : props.defaultDate)
const formTime = ref(props.todo ? (props.todo.time || '') : '')
const errorMsg = ref('')

function handleSave() {
  const title = formTitle.value.trim()
  if (!title) {
    errorMsg.value = '请输入标题'
    return
  }
  const date = formDate.value.trim()
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errorMsg.value = '请输入正确的日期格式 (YYYY-MM-DD)'
    return
  }
  const time = formTime.value.trim()
  if (time && !/^\d{2}:\d{2}$/.test(time)) {
    errorMsg.value = '时间格式应为 HH:mm，或留空'
    return
  }
  errorMsg.value = ''
  emit('save', {
    title,
    body: formBody.value.trim(),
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
  box-sizing: border-box;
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
  min-width: 0;
}

.form-group--half {
  flex: 1;
  min-width: 0;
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
  letter-spacing: 0.5px;
}

.form-input {
  width: 100%;
  height: 42px;
  border: var(--nb-border);
  padding: 0 12px;
  font-size: 15px;
  font-weight: 600;
  background: #fff;
  box-shadow: var(--nb-shadow-sm);
  outline: none;
  box-sizing: border-box;
}

.form-textarea {
  width: 100%;
  height: 100px;
  border: var(--nb-border);
  padding: 10px 12px;
  font-size: 15px;
  font-weight: 600;
  background: #fff;
  box-shadow: var(--nb-shadow-sm);
  outline: none;
  box-sizing: border-box;
}

.form-error {
  color: #d63031;
  font-weight: 800;
  font-size: 13px;
  margin-bottom: 10px;
  padding: 8px;
  background: #ffe0e0;
  border: 2px solid #d63031;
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
