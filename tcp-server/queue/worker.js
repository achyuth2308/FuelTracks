const redis = require('./redisClient');
const logger = require('../utils/logger');

logger.info('Worker started. Listening to gps_queue...');

async function processGpsQueue() {
    await redis.connect();
    while (true) {
        try {
            const [, data] = await redis.brpop('gps_queue', 0);
            const gps = JSON.parse(data);

            // TODO: INSERT INTO gps_logs (...) VALUES (...)
            logger.info({ imei: gps.imei, ts: gps.timestamp }, 'DB Insert done');

        } catch (e) {
            logger.error({ err: e }, 'Worker error');
            await new Promise(r => setTimeout(r, 1000));
        }
    }
}

processGpsQueue();