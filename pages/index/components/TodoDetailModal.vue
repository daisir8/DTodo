<template>
  <view class="modal-overlay" @click="$emit('close')">
    <view class="modal-content nb-card" @click.stop>
      <!-- Header -->
      <view class="detail-header">
        <view class="nb-btn detail-close-btn" @click="$emit('close')">← Back</view>
        <view class="detail-actions">
          <view class="nb-btn detail-edit-btn" @click="$emit('edit', todo)">Edit</view>
          <view class="nb-btn detail-delete-btn" @click="confirmDelete">Delete</view>
        </view>
      </view>

      <!-- 状态标签 -->
      <view class="detail-status" :class="todo.completed ? 'detail-status--done' : 'detail-status--open'">
        {{ todo.completed ? '✓ Completed' : '○ Open' }}
      </view>

      <!-- 标题 -->
      <text class="detail-title" :class="{ 'detail-title--completed': todo.completed }">
        {{ todo.title }}
      </text>

      <!-- 元信息 -->
      <view class="detail-meta">
        <view class="detail-meta-item" style="background-color: var(--nb-yellow-light);">
          <text class="detail-meta-label">Date</text>
          <text class="detail-meta-value">{{ todo.date }}</text>
        </view>
        <view v-if="todo.time" class="detail-meta-item" style="background-color: var(--nb-blue-light);">
          <text class="detail-meta-label">Time</text>
          <text class="detail-meta-value">{{ todo.time }}</text>
        </view>
        <view class="detail-meta-item" style="background-color: var(--nb-purple-light);">
          <text class="detail-meta-label">Created</text>
          <text class="detail-meta-value">{{ createdDate }}</text>
        </view>
      </view>

      <!-- 正文 -->
      <view v-if="todo.body" class="detail-body-wrap">
        <text class="detail-body-label">Details</text>
        <text class="detail-body">{{ todo.body }}</text>
      </view>
      <view v-else class="detail-body-wrap">
        <text class="detail-body-empty">No additional details</text>
      </view>

      <!-- 底部操作 -->
      <view class="detail-footer">
        <view
          class="nb-btn detail-toggle-btn"
          :class="todo.completed ? 'detail-toggle-btn--undo' : 'detail-toggle-btn--done'"
          @click="$emit('toggle', todo.id)"
        >
          {{ todo.completed ? '↩ Mark as Undone' : '✓ Mark as Done' }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  todo: { type: Object, required: true }
})

const emit = defineEmits(['close', 'edit', 'delete', 'toggle'])

const createdDate = computed(() => {
  if (!props.todo.createdAt) return 'Unknown'
  return new Date(props.todo.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
})

function confirmDelete() {
  uni.showModal({
    title: 'Delete Todo',
    content: `Are you sure you want to delete "${props.todo.title}"?`,
    confirmText: 'Delete',
    cancelText: 'Cancel',
    confirmColor: '#FF6B9D',
    success: (res) => {
      if (res.confirm) {
        emit('delete', props.todo.id)
        emit('close')
      }
    }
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
  padding: 40px 16px 0;
  overflow-y: auto;
}

.modal-content {
  width: 100%;
  max-width: 520px;
  padding: 20px;
  background: #fff;
  margin-bottom: 40px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.detail-close-btn {
  font-size: 13px;
}

.detail-actions {
  display: flex;
  gap: 8px;
}

.detail-edit-btn {
  font-size: 13px;
  background-color: var(--nb-blue-light);
}

.detail-delete-btn {
  font-size: 13px;
  background-color: var(--nb-pink-light);
}

.detail-status {
  display: inline-block;
  font-weight: 800;
  font-size: 12px;
  padding: 4px 12px;
  border: 2px solid var(--nb-black);
  margin-bottom: 14px;
  text-transform: uppercase;
}

.detail-status--open {
  background-color: var(--nb-orange-light);
  color: #c25a30;
}

.detail-status--done {
  background-color: var(--nb-green-light);
  color: #3d7a40;
}

.detail-title {
  display: block;
  font-size: 26px;
  font-weight: 800;
  margin-bottom: 16px;
  line-height: 1.2;
  word-break: break-word;
}

.detail-title--completed {
  text-decoration: line-through;
  opacity: 0.5;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.detail-meta-item {
  padding: 8px 12px;
  border: 2px solid var(--nb-black);
  border-radius: var(--nb-radius);
}

.detail-meta-label {
  display: block;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
}

.detail-meta-value {
  font-size: 14px;
  font-weight: 700;
}

.detail-body-wrap {
  margin-bottom: 18px;
  padding: 14px;
  border: var(--nb-border);
  background: #fafafa;
}

.detail-body-label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  margin-bottom: 8px;
  color: #888;
}

.detail-body {
  font-size: 15px;
  line-height: 1.6;
  font-weight: 500;
  white-space: pre-wrap;
  word-break: break-word;
}

.detail-body-empty {
  font-size: 14px;
  color: #ccc;
  font-weight: 600;
  font-style: italic;
}

.detail-footer {
  padding-top: 14px;
  border-top: var(--nb-border);
}

.detail-toggle-btn {
  width: 100%;
  text-align: center;
  font-size: 14px;
  padding: 12px;
}

.detail-toggle-btn--done {
  background-color: var(--nb-green);
}

.detail-toggle-btn--undo {
  background-color: var(--nb-orange);
}
</style>
