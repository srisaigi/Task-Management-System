'use client';

import { formatDistanceToNow } from 'date-fns';
import { MessageSquare, Eye, Paperclip, AlertCircle } from 'lucide-react';

const priorityColors = {
  lowest: 'bg-blue-100 text-blue-800',
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  highest: 'bg-red-100 text-red-800',
};

const statusColors = {
  todo: 'bg-gray-100 text-gray-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  'in-review': 'bg-purple-100 text-purple-800',
  done: 'bg-green-100 text-green-800',
  blocked: 'bg-red-100 text-red-800',
};

export default function TaskCard({ task, onClick, onDragStart }) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-mono text-gray-500 bg-gray-50 px-2 py-1 rounded">
          {task.key}
        </span>
        <span className={`text-xs font-semibold px-2 py-1 rounded ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
        {task.title}
      </h3>

      <div className="flex flex-wrap gap-1 mb-3">
        {task.labels?.map((label) => (
          <span
            key={label}
            className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded"
          >
            {label}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        {task.storyPoints > 0 && (
          <span className="bg-gray-100 px-2 py-1 rounded">
            {task.storyPoints} pts
          </span>
        )}
        {task.dueDate && (
          <span>{formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}</span>
        )}
      </div>

      <div className="flex items-center gap-3 text-gray-600 text-xs">
        {task.comments?.length > 0 && (
          <div className="flex items-center gap-1">
            <MessageSquare size={14} />
            {task.comments.length}
          </div>
        )}
        {task.watchers?.length > 0 && (
          <div className="flex items-center gap-1">
            <Eye size={14} />
            {task.watchers.length}
          </div>
        )}
        {task.attachments?.length > 0 && (
          <div className="flex items-center gap-1">
            <Paperclip size={14} />
            {task.attachments.length}
          </div>
        )}
      </div>

      {task.assignedTo && (
        <div className="mt-3 pt-3 border-t flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-blue-600">
              {task.assignedTo.firstName?.[0]}
            </span>
          </div>
          <span className="text-xs text-gray-600">
            {task.assignedTo.firstName} {task.assignedTo.lastName}
          </span>
        </div>
      )}
    </div>
  );
}
