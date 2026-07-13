'use client'

import { useTodos } from '@/lib/hooks/useTodos'
import TodoForm from '@/components/TodoForm'
import TodoList from '@/components/TodoList'
import Filters from '@/components/Filters'
import CategoryFilter from '@/components/CategoryFilter'
import SearchBar from '@/components/SearchBar'
import Statistics from '@/components/Statistics'
import DarkModeToggle from '@/components/DarkModeToggle'
import { useEffect, useState } from 'react'

export default function Home() {
  const {
    todos,
    allTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    stats,
  } = useTodos()

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-2xl font-bold mb-2">⏳ Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-2">📝 Todo App</h1>
            <p className="text-gray-600 dark:text-gray-400">Organize your tasks with categories, priorities, and due dates</p>
          </div>
          <DarkModeToggle />
        </div>

        {/* Statistics */}
        <Statistics stats={stats} />

        {/* Add Todo Form */}
        <TodoForm onAdd={addTodo} />

        {/* Search */}
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        {/* Filters */}
        <Filters filter={filter} onFilterChange={setFilter} stats={stats} />

        {/* Category Filter */}
        <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

        {/* Todo List */}
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

        {/* Clear Completed Button */}
        {stats.completed > 0 && (
          <button
            onClick={() => {
              const newTodos = allTodos.filter(t => !t.completed)
              localStorage.setItem('todos', JSON.stringify(newTodos))
              window.location.reload()
            }}
            className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition"
          >
            Clear Completed ({stats.completed})
          </button>
        )}
      </div>
    </div>
  )
}
