import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import Task from '../models/Task.js';
import Project from '../models/Project.js';

const initializeWebSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    transports: ['websocket', 'polling'],
  });

  // Middleware for authentication
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      socket.email = decoded.email;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  // Connection handler
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);

    // Join project room
    socket.on('join-project', (projectId) => {
      socket.join(`project-${projectId}`);
      console.log(`User ${socket.userId} joined project ${projectId}`);
      io.to(`project-${projectId}`).emit('user-joined', {
        userId: socket.userId,
        message: `User ${socket.email} joined the project`,
      });
    });

    // Leave project room
    socket.on('leave-project', (projectId) => {
      socket.leave(`project-${projectId}`);
      io.to(`project-${projectId}`).emit('user-left', {
        userId: socket.userId,
        message: `User ${socket.email} left the project`,
      });
    });

    // Real-time task update
    socket.on('task-updated', (data) => {
      io.to(`project-${data.projectId}`).emit('task-update', {
        taskId: data.taskId,
        updates: data.updates,
        updatedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Real-time task status change
    socket.on('task-status-change', (data) => {
      io.to(`project-${data.projectId}`).emit('task-status-changed', {
        taskId: data.taskId,
        status: data.status,
        changedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Real-time task creation
    socket.on('task-created', (data) => {
      io.to(`project-${data.projectId}`).emit('new-task', {
        task: data.task,
        createdBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Real-time task deletion
    socket.on('task-deleted', (data) => {
      io.to(`project-${data.projectId}`).emit('task-removed', {
        taskId: data.taskId,
        deletedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Real-time comment
    socket.on('comment-added', (data) => {
      io.to(`task-${data.taskId}`).emit('new-comment', {
        taskId: data.taskId,
        comment: data.comment,
        addedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Join task room for real-time collaboration
    socket.on('join-task', (taskId) => {
      socket.join(`task-${taskId}`);
      io.to(`task-${taskId}`).emit('user-viewing-task', {
        taskId,
        userId: socket.userId,
        email: socket.email,
      });
    });

    // Leave task room
    socket.on('leave-task', (taskId) => {
      socket.leave(`task-${taskId}`);
      io.to(`task-${taskId}`).emit('user-left-task', {
        taskId,
        userId: socket.userId,
      });
    });

    // Sprint updates
    socket.on('sprint-updated', (data) => {
      io.to(`sprint-${data.sprintId}`).emit('sprint-change', {
        sprintId: data.sprintId,
        updates: data.updates,
        updatedBy: socket.userId,
        timestamp: new Date(),
      });
    });

    // Typing indicator
    socket.on('user-typing', (data) => {
      io.to(`task-${data.taskId}`).emit('user-typing-comment', {
        taskId: data.taskId,
        userId: socket.userId,
        email: socket.email,
      });
    });

    // Stop typing
    socket.on('user-stop-typing', (data) => {
      io.to(`task-${data.taskId}`).emit('user-stopped-typing', {
        taskId: data.taskId,
        userId: socket.userId,
      });
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
      socket.broadcast.emit('user-disconnected', {
        userId: socket.userId,
        message: `User ${socket.email} disconnected`,
      });
    });

    // Error handler
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  return io;
};

export default initializeWebSocket;
