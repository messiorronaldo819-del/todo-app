'use client'

import { Todo } from '@/lib/types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'High':
      return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    case 'Medium':
      return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
    case 'Low':
      return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
  }
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Work':
      return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
    case 'Personal':
      return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
    case 'Shopping':
      return 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200'
    case 'Health':
      return 'bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200'
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
  }
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed

  return (
    <div
      className={`bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-3 flex items-start gap-3 transition ${
        todo.completed ? 'opacity-60' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="mt-1 w-5 h-5 accent-blue-600 cursor-pointer"
      />
      <div className="flex-1">
        <h3
          className={`font-bold text-lg ${
            todo.completed
              ? 'line-through text-gray-500 dark:text-gray-400'
              : 'text-gray-900 dark:text-white'
          }`}
        >
          {todo.title}
        </h3>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className={`text-xs font-bold px-2 py-1 rounded ${getCategoryColor(todo.category)}`}>
            {todo.category}
          </span>
          <span className={`text-xs font-bold px-2 py-1 rounded ${getPriorityColor(todo.priority)}`}>
            {todo.priority}
          </span>
          {todo.dueDate && (
            <span
              className={`text-xs font-bold px-2 py-1 rounded ${
                isOverdue
                  ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              📅 {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-bold text-xl transition"
      >
        ✕
      </button>
    </div>
  )
}
