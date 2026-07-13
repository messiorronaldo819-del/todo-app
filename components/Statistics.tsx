'use client'

interface StatisticsProps {
  stats: {
    total: number
    completed: number
    active: number
    completionPercentage: number
  }
}

export default function Statistics({ stats }: StatisticsProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">📊 Statistics</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 text-sm">Total Todos</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-300">{stats.total}</p>
        </div>
        <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 text-sm">Completed</p>
          <p className="text-3xl font-bold text-green-600 dark:text-green-300">{stats.completed}</p>
        </div>
        <div className="bg-orange-100 dark:bg-orange-900 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 text-sm">Active</p>
          <p className="text-3xl font-bold text-orange-600 dark:text-orange-300">{stats.active}</p>
        </div>
        <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-lg">
          <p className="text-gray-600 dark:text-gray-300 text-sm">Completion</p>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-300">{stats.completionPercentage}%</p>
        </div>
      </div>
    </div>
  )
}
