export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  category: 'Work' | 'Personal' | 'Shopping' | 'Health'
  priority: 'High' | 'Medium' | 'Low'
  dueDate?: string
  createdAt: string
  updatedAt: string
}

export type FilterType = 'all' | 'active' | 'completed'
