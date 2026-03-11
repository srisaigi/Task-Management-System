import Team from '../models/Team.js';
import User from '../models/User.js';
import { getCache, setCache, deleteCache, clearCachePattern } from '../config/redis.js';

export const createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;

    const team = new Team({
      name,
      description,
      ownerId: req.userId,
      members: [{ userId: req.userId, role: 'admin' }],
    });

    await team.save();
    await team.populate('ownerId', 'firstName lastName email');
    await team.populate('members.userId', 'firstName lastName email avatar');

    res.status(201).json({ message: 'Team created successfully', data: team });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create team', error: error.message });
  }
};

export const getTeams = async (req, res) => {
  try {
    const cacheKey = `teams:${req.userId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const teams = await Team.find({
      'members.userId': req.userId,
    })
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email avatar')
      .sort({ createdAt: -1 });

    await setCache(cacheKey, teams, 3600);
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch teams', error: error.message });
  }
};

export const getTeamById = async (req, res) => {
  try {
    const { teamId } = req.params;
    const cacheKey = `team:${teamId}`;

    const cached = await getCache(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const team = await Team.findById(teamId)
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email avatar');

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    await setCache(cacheKey, team, 3600);
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch team', error: error.message });
  }
};

export const updateTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const team = await Team.findByIdAndUpdate(teamId, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('ownerId', 'firstName lastName email')
      .populate('members.userId', 'firstName lastName email avatar');

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    await deleteCache(`team:${teamId}`);
    await clearCachePattern(`teams:*`);

    res.json({ message: 'Team updated successfully', data: team });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update team', error: error.message });
  }
};

export const addTeamMember = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { userId, role } = req.body;

    const team = await Team.findByIdAndUpdate(
      teamId,
      { $push: { members: { userId, role: role || 'member' } } },
      { new: true }
    ).populate('members.userId', 'firstName lastName email avatar');

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const user = await User.findById(userId);
    if (user && !user.teams.includes(teamId)) {
      user.teams.push(teamId);
      await user.save();
    }

    await deleteCache(`team:${teamId}`);
    await clearCachePattern(`teams:*`);

    res.json({ message: 'Member added to team', data: team });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add team member', error: error.message });
  }
};

export const removeTeamMember = async (req, res) => {
  try {
    const { teamId, userId } = req.params;

    const team = await Team.findByIdAndUpdate(
      teamId,
      { $pull: { members: { userId } } },
      { new: true }
    ).populate('members.userId', 'firstName lastName email avatar');

    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const user = await User.findById(userId);
    if (user) {
      user.teams = user.teams.filter((id) => id.toString() !== teamId);
      await user.save();
    }

    await deleteCache(`team:${teamId}`);
    await clearCachePattern(`teams:*`);

    res.json({ message: 'Member removed from team', data: team });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove team member', error: error.message });
  }
};

export const updateMemberRole = async (req, res) => {
  try {
    const { teamId, userId } = req.params;
    const { role } = req.body;

    const team = await Team.findById(teamId);
    if (!team) {
      return res.status(404).json({ message: 'Team not found' });
    }

    const member = team.members.find((m) => m.userId.toString() === userId);
    if (!member) {
      return res.status(404).json({ message: 'Member not found in team' });
    }

    member.role = role;
    await team.save();
    await team.populate('members.userId', 'firstName lastName email avatar');

    await deleteCache(`team:${teamId}`);

    res.json({ message: 'Member role updated', data: team });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update member role', error: error.message });
  }
};
