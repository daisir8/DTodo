<template>
  <view class="app-shell">
    <CalendarHeader
      :year="currentYear"
      :month="currentMonth"
      @prevMonth="prevMonth"
      @nextMonth="nextMonth"
      @goToday="goToday"
    />

    <SearchBar v-model="searchQuery" />

    <CalendarGrid
      :year="currentYear"
      :month="currentMonth"
      :selectedDate="selectedDate"
      :todos="todos"
      @selectDate="openDayPanel"
      @dblclickDate="openTimeline"
    />

    <!-- 底部弹出面板：当日待办列表 -->
    <DayColumn
      v-if="showDayPanel"
      :selectedDate="selectedDate"
      :todos="todos"
      :searchQuery="searchQuery"
      @create="openCreateForm"
      @view="viewTodo"
      @toggle="toggleTodo"
      @close="showDayPanel = false"
    />

    <!-- 创建/编辑表单 -->
    <TodoFormModal
      v-if="showCreateForm"
      :todo="editingTodo"
      :defaultDate="selectedDate"
      @close="closeForm"
      @save="handleSave"
    />

    <!-- 详情查看 -->
    <TodoDetailModal
      v-if="viewingTodo"
      :todo="viewingTodo"
      @close="closeDetail"
      @edit="openEditForm"
      @delete="deleteTodo"
      @toggle="toggleTodo"
    />

    <!-- 时间线 -->
    <TimelineView
      v-if="showTimeline"
      :date="timelineDate"
      :todos="todos"
      @close="closeTimeline"
      @viewTodo="onTimelineViewTodo"
    />
  </view>
</template>

<script>
import { todayStr } from '@/utils/dateUtils.js'
import { generateId, loadTodos, saveTodos } from '@/utils/storage.js'

import CalendarHeader from './components/CalendarHeader.vue'
import SearchBar from './components/SearchBar.vue'
import CalendarGrid from './components/CalendarGrid.vue'
import DayColumn from './components/DayColumn.vue'
import TodoFormModal from './components/TodoFormModal.vue'
import TodoDetailModal from './components/TodoDetailModal.vue'
import TimelineView from './components/TimelineView.vue'

export default {
  components: {
    CalendarHeader,
    SearchBar,
    CalendarGrid,
    DayColumn,
    TodoFormModal,
    TodoDetailModal,
    TimelineView
  },
  data() {
    const today = new Date()
    return {
      currentYear: today.getFullYear(),
      currentMonth: today.getMonth(),
      selectedDate: todayStr(),
      todos: [],
      searchQuery: '',
      viewingTodo: null,
      editingTodo: null,
      showCreateForm: false,
      showDayPanel: false,
      showTimeline: false,
      timelineDate: todayStr()
    }
  },
  onLoad() {
    const stored = loadTodos()
    if (stored.length > 0) {
      this.todos = stored
      const latest = stored.reduce((a, b) => a.createdAt > b.createdAt ? a : b)
      this.selectedDate = latest.date
    }
  },
  watch: {
    todos: {
      handler(todos) {
        saveTodos(todos)
      },
      deep: true
    }
  },
  methods: {
    prevMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11
        this.currentYear--
      } else {
        this.currentMonth--
      }
    },
    nextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0
        this.currentYear++
      } else {
        this.currentMonth++
      }
    },
    goToday() {
      const now = new Date()
      this.currentYear = now.getFullYear()
      this.currentMonth = now.getMonth()
      this.selectedDate = todayStr()
    },
    selectDate(date) {
      this.selectedDate = date
    },
    openDayPanel(date) {
      this.selectedDate = date
      this.showDayPanel = true
    },
    openCreateForm() {
      this.editingTodo = null
      this.showCreateForm = true
    },
    openEditForm(todo) {
      this.viewingTodo = null
      this.editingTodo = todo
      this.showCreateForm = true
    },
    closeForm() {
      this.showCreateForm = false
      this.editingTodo = null
    },
    closeDetail() {
      this.viewingTodo = null
    },
    closeTimeline() {
      this.showTimeline = false
    },
    onTimelineViewTodo(t) {
      this.showTimeline = false
      this.viewTodo(t)
    },
    handleSave(data) {
      if (this.editingTodo) {
        const t = this.todos.find(t => t.id === this.editingTodo.id)
        if (t) {
          t.title = data.title
          t.body = data.body
          t.date = data.date
          t.time = data.time
        }
      } else {
        this.todos.push({
          id: generateId(),
          title: data.title,
          body: data.body,
          date: data.date,
          time: data.time,
          completed: false,
          createdAt: Date.now()
        })
      }
      this.selectedDate = data.date
      this.closeForm()
    },
    viewTodo(todo) {
      this.viewingTodo = todo
    },
    toggleTodo(id) {
      const t = this.todos.find(t => t.id === id)
      if (t) {
        t.completed = !t.completed
      }
    },
    deleteTodo(id) {
      const idx = this.todos.findIndex(t => t.id === id)
      if (idx !== -1) {
        this.todos.splice(idx, 1)
      }
      if (this.viewingTodo && this.viewingTodo.id === id) {
        this.viewingTodo = null
      }
    },
    openTimeline(date) {
      this.timelineDate = date
      this.showTimeline = true
    }
  }
}
</script>

<style scoped>
.app-shell {
  padding: 12px;
  min-height: 100vh;
  background-color: var(--nb-bg);
  max-width: 600px;
  margin: 0 auto;
}
</style>
