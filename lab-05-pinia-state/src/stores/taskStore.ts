import { defineStore } from 'pinia'

export const useTaskStore = defineStore('taskStore', {
    state: () => ({ tasks: [{ id: 1, title: 'Task 1', done: false }], filter: 'all' }),
    actions: {
        addTask(title: string) {
            const newTask = {
                id: Date.now(),
                title,
                done: false
            }
            this.tasks.push(newTask)
        },
        toggleTask(id: number) {
            const task = this.tasks.find(task => task.id === id)
            if (task) {
                task.done = !task.done
            }
        },
        removeTask(id: number) {
            this.tasks = this.tasks.filter(task => task.id !== id)
        },
    },
    getters: {
        totalCount: (state) => state.tasks.length,
        doneCount: (state) => state.tasks.filter(task => task.done).length,
        activeCount: (state) => state.tasks.filter(task => !task.done).length,
        filteredTasks: (state) => {
            if (state.filter === 'active') {
                return state.tasks.filter(task => !task.done)
            }

            if (state.filter === 'done') {
                return state.tasks.filter(task => task.done)
            }
            return state.tasks
        }
    }
})