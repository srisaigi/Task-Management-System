'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'next/navigation';
import { Plus, Settings, Users } from 'lucide-react';
import TaskBoard from '@/components/TaskBoard';
import CreateTaskModal from '@/components/CreateTaskModal';
import { setCurrentProject } from '@/redux/slices/projectSlice';
import { setTasks, setCurrentTask, updateTaskStatus } from '@/redux/slices/taskSlice';
import { projectService, taskService } from '@/services/api';
import { joinProject, leaveProject, emitTaskStatusChange, subscribeToTaskUpdate } from '@/services/socket';

const columns = [
  { status: 'todo', label: 'To Do' },
  { status: 'in-progress', label: 'In Progress' },
  { status: 'in-review', label: 'In Review' },
  { status: 'done', label: 'Done' },
];

export default function ProjectPage() {
  const params = useParams();
  const dispatch = useDispatch();
  const { currentProject } = useSelector((state) => state.projects);
  const { tasks } = useSelector((state) => state.tasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const project = await projectService.getProjectById(params.projectId);
        dispatch(setCurrentProject(project));

        const projectTasks = await taskService.getTasks({
          projectId: params.projectId,
        });
        dispatch(setTasks(projectTasks));

        joinProject(params.projectId);
      } catch (error) {
        console.error('Failed to fetch project:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();

    return () => {
      leaveProject(params.projectId);
    };
  }, [params.projectId, dispatch]);

  const handleTaskCreate = async (taskData) => {
    try {
      const newTask = await taskService.createTask(taskData);
      dispatch(setTasks([...tasks, newTask]));
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleTaskMove = async (taskId, newStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, newStatus);
      dispatch(updateTaskStatus({ taskId, status: newStatus }));
      emitTaskStatusChange(params.projectId, taskId, newStatus);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleTaskClick = async (task) => {
    dispatch(setCurrentTask(task));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{currentProject?.name}</h1>
            <p className="text-gray-600 mt-1">{currentProject?.description}</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <Users size={18} />
              Team
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              <Settings size={18} />
              Settings
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus size={18} />
              New Task
            </button>
          </div>
        </div>

        {/* Task Board */}
        <TaskBoard
          tasks={tasks}
          columns={columns}
          onTaskClick={handleTaskClick}
          onTaskMove={handleTaskMove}
        />
      </div>

      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectId={params.projectId}
        onTaskCreate={handleTaskCreate}
      />
    </div>
  );
}
