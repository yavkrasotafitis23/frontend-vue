import { defineStore } from 'pinia'

export const useTaskStore = defineStore('taskStore', {
    state: () => ({ tasks: [{ id: 1, title: 'Task 1', done: false }] }),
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
        }
    }
})