import { defineStore } from 'pinia'

interface Task {
    id: number;
    title: string;
    done: boolean;
}

export const useTaskStore = defineStore('taskStore', {
    state: () => ({ tasks: [] as Task[], filter: 'all' }),
    actions: {
        saveToStorage() {
            localStorage.setItem(
                'tasks',
                JSON.stringify(this.tasks)
            )
        },
        loadFromStorage() {
            const data = localStorage.getItem('tasks')

            if (data) {
                this.tasks = JSON.parse(data)
            }
        },
        addTask(title: string) {
            const newTask = {
                id: Date.now(),
                title,
                done: false
            }
            this.tasks.push(newTask)
            this.saveToStorage()
        },
        toggleTask(id: number) {
            const task = this.tasks.find(task => task.id === id)
            if (task) {
                task.done = !task.done
                this.saveToStorage()
            }
        },
        removeTask(id: number) {
            this.tasks = this.tasks.filter(task => task.id !== id)
            this.saveToStorage()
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