import io from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const initializeSocket = (token) => {
  socket = io(SOCKET_URL, {
    auth: {
      token,
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('Socket connected');
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });

  return socket;
};

export const getSocket = () => socket;

export const joinProject = (projectId) => {
  if (socket) {
    socket.emit('join-project', projectId);
  }
};

export const leaveProject = (projectId) => {
  if (socket) {
    socket.emit('leave-project', projectId);
  }
};

export const joinTask = (taskId) => {
  if (socket) {
    socket.emit('join-task', taskId);
  }
};

export const leaveTask = (taskId) => {
  if (socket) {
    socket.emit('leave-task', taskId);
  }
};

export const emitTaskUpdate = (projectId, taskId, updates) => {
  if (socket) {
    socket.emit('task-updated', { projectId, taskId, updates });
  }
};

export const emitTaskStatusChange = (projectId, taskId, status) => {
  if (socket) {
    socket.emit('task-status-change', { projectId, taskId, status });
  }
};

export const emitTaskCreated = (projectId, task) => {
  if (socket) {
    socket.emit('task-created', { projectId, task });
  }
};

export const emitTaskDeleted = (projectId, taskId) => {
  if (socket) {
    socket.emit('task-deleted', { projectId, taskId });
  }
};

export const emitCommentAdded = (taskId, comment) => {
  if (socket) {
    socket.emit('comment-added', { taskId, comment });
  }
};

export const subscribeToTaskUpdate = (callback) => {
  if (socket) {
    socket.on('task-update', callback);
  }
};

export const subscribeToTaskStatusChange = (callback) => {
  if (socket) {
    socket.on('task-status-changed', callback);
  }
};

export const subscribeToNewTask = (callback) => {
  if (socket) {
    socket.on('new-task', callback);
  }
};

export const subscribeToTaskRemoved = (callback) => {
  if (socket) {
    socket.on('task-removed', callback);
  }
};

export const subscribeToNewComment = (callback) => {
  if (socket) {
    socket.on('new-comment', callback);
  }
};

export const subscribeToUserJoined = (callback) => {
  if (socket) {
    socket.on('user-joined', callback);
  }
};

export const subscribeToUserLeft = (callback) => {
  if (socket) {
    socket.on('user-left', callback);
  }
};

export const unsubscribe = (event) => {
  if (socket) {
    socket.off(event);
  }
};
