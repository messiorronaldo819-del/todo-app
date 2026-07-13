'use client'

import { useState, useEffect, useCallback } from 'react'
import { Todo, FilterType } from '../types'

const STORAGE_KEY = 'todos'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filter, setFilter] = useState<FilterType>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  // Load todos from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem(STORAGE_KEY)
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos))
      } catch (error) {
        console.error('Failed to load todos:', error)
      }
    }
    setIsLoading(false)
  }, [])

  // Save todos to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, isLoading])

  const addTodo = useCallback(
    (title: string, category: string, priority: string, dueDate?: string) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        title,
        completed: false,
        category: category as any,
        priority: priority as any,
        dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setTodos([newTodo, ...todos])
      return newTodo
    },
    [todos]
  )

  const updateTodo = useCallback(
    (id: string, updates: Partial<Todo>) => {
      setTodos(todos.map(todo =>
        todo.id === id
          ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
          : todo
      ))
    },
    [todos]
  )

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos(todos.filter(todo => todo.id !== id))
    },
    [todos]
  )

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos(todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
          : todo
      ))
    },
    [todos]
  )

  const clearCompleted = useCallback(() => {
    setTodos(todos.filter(todo => !todo.completed))
  }, [todos])

  // Filter and search
  const filteredTodos = todos.filter(todo => {
    // Filter by status
    if (filter === 'active' && todo.completed) return false
    if (filter === 'completed' && !todo.completed) return false

    // Filter by category
    if (selectedCategory !== 'All' && todo.category !== selectedCategory) return false

    // Filter by search term
    if (searchTerm && !todo.title.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false
    }

    return true
  })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    completionPercentage: todos.length === 0 ? 0 : Math.round((todos.filter(t => t.completed).length / todos.length) * 100),
  }

  return {
    todos: filteredTodos,
    allTodos: todos,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    filter,
    setFilter,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    isLoading,
    stats,
  }
}
