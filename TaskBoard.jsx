'use client';

import TaskCard from './TaskCard';

export default function TaskBoard({ tasks = [], columns = [], onTaskClick, onTaskMove }) {
  const groupTasksByStatus = () => {
    const grouped = {};
    columns.forEach((col) => {
      grouped[col.status] = tasks.filter((t) => t.status === col.status);
    });
    return grouped;
  };

  const groupedTasks = groupTasksByStatus();

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    onTaskMove(taskId, status);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 auto-cols-max overflow-x-auto pb-4">
      {columns.map((column) => (
        <div
          key={column.status}
          className="flex-shrink-0 w-80 bg-gray-50 rounded-lg p-4"
        >
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center justify-between">
              {column.label}
              <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                {groupedTasks[column.status]?.length || 0}
              </span>
            </h3>
          </div>

          <div
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.status)}
            className="space-y-3 min-h-96 bg-gray-100 rounded-lg p-2"
          >
            {groupedTasks[column.status]?.map((task) => (
              <div
                key={task._id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = 'move';
                  e.dataTransfer.setData('taskId', task._id);
                }}
              >
                <TaskCard
                  task={task}
                  onClick={() => onTaskClick(task)}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('taskId', task._id);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
