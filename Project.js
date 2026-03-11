import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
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
    key: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    icon: {
      type: String,
      default: null,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    members: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        role: {
          type: String,
          enum: ['admin', 'lead', 'developer', 'viewer'],
          default: 'developer',
        },
      },
    ],
    status: {
      type: String,
      enum: ['active', 'archived', 'planning'],
      default: 'active',
    },
    visibility: {
      type: String,
      enum: ['private', 'internal', 'public'],
      default: 'internal',
    },
    settings: {
      allowAutoAssign: { type: Boolean, default: false },
      allowPublicAccess: { type: Boolean, default: false },
      defaultAssignee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    },
    issueTypes: [
      {
        name: String,
        icon: String,
        description: String,
      },
    ],
    metadata: {
      totalTasks: { type: Number, default: 0 },
      completedTasks: { type: Number, default: 0 },
      activeSprints: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
