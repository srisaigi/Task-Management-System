import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/task-management', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Create indexes for better performance
    await createIndexes();

    return conn;
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

const createIndexes = async () => {
  try {
    // User indexes
    const User = mongoose.model('User');
    await User.collection.createIndex({ email: 1 }, { unique: true });
    await User.collection.createIndex({ createdAt: -1 });

    // Project indexes
    const Project = mongoose.model('Project');
    await Project.collection.createIndex({ ownerId: 1 });
    await Project.collection.createIndex({ teamId: 1 });
    await Project.collection.createIndex({ status: 1 });

    // Task indexes
    const Task = mongoose.model('Task');
    await Task.collection.createIndex({ projectId: 1 });
    await Task.collection.createIndex({ sprintId: 1 });
    await Task.collection.createIndex({ assignedTo: 1 });
    await Task.collection.createIndex({ status: 1 });
    await Task.collection.createIndex({ priority: 1 });

    // Sprint indexes
    const Sprint = mongoose.model('Sprint');
    await Sprint.collection.createIndex({ projectId: 1 });
    await Sprint.collection.createIndex({ status: 1 });

    console.log('Database indexes created successfully');
  } catch (error) {
    console.error('Index creation error:', error.message);
  }
};

export default connectDB;
