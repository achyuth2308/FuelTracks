const redis = require('../queue/redisClient');

exports.queueGps = (data) => redis.lpush('gps_queue', JSON.stringify(data));
exports.queueAlert = (data) => redis.lpush('alert_queue', JSON.stringify(data));

// For dashboard: instant state
exports.updateLiveState = (imei, data) => redis.hset('device:live', imei, JSON.stringify(data));