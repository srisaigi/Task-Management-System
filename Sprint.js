import mongoose from 'mongoose';

const sprintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    status: {
      type: String,
      enum: ['planning', 'active', 'completed', 'archived'],
      default: 'planning',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    goal: {
      type: String,
      default: '',
    },
    tasks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task',
      },
    ],
    velocity: {
      target: { type: Number, default: 0 },
      actual: { type: Number, default: 0 },
    },
    retrospective: {
      notes: String,
      completedAt: Date,
    },
    metadata: {
      totalTasks: { type: Number, default: 0 },
      completedTasks: { type: Number, default: 0 },
      burndownData: [
        {
          date: Date,
          remaining: Number,
        },
      ],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Sprint', sprintSchema);
