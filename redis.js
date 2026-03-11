import redis from 'redis';
import dotenv from 'dotenv';

dotenv.config();

let client;

export const initRedis = async () => {
  try {
    client = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            console.log('Max retries reached, ending reconnection attempt');
            return new Error('Max Redis retries exceeded');
          }
          return retries * 100;
        },
      },
    });

    client.on('error', (err) => {
      console.log('Redis Client Error', err);
    });

    await client.connect();
    console.log('Redis client connected');
    return client;
  } catch (error) {
    console.log('Redis connection failed, using in-memory cache:', error.message);
    return null;
  }
};

export const getRedis = () => client;

export const setCache = async (key, value, expiry = 3600) => {
  try {
    if (client) {
      await client.setEx(key, expiry, JSON.stringify(value));
    }
  } catch (error) {
    console.error('Cache set error:', error.message);
  }
};

export const getCache = async (key) => {
  try {
    if (client) {
      const value = await client.get(key);
      return value ? JSON.parse(value) : null;
    }
    return null;
  } catch (error) {
    console.error('Cache get error:', error.message);
    return null;
  }
};

export const deleteCache = async (key) => {
  try {
    if (client) {
      await client.del(key);
    }
  } catch (error) {
    console.error('Cache delete error:', error.message);
  }
};

export const clearCachePattern = async (pattern) => {
  try {
    if (client) {
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        await client.del(keys);
      }
    }
  } catch (error) {
    console.error('Cache pattern clear error:', error.message);
  }
};
