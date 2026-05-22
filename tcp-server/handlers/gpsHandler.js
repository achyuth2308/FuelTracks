const { queueGps, updateLiveState } = require('../services/telemetryService');
const logger = require('../utils/logger');

async function handleGpsData(parsedData, socket) {
    if (!parsedData.isValid) {
        logger.warn({ imei: parsedData.imei }, 'Invalid GPS received');
        return;
    }

    // 1. Update live state for dashboard - instant
    await updateLiveState(parsedData.imei, parsedData);

    // 2. Push to queue for DB worker
    await queueGps(parsedData);

    logger.info({ imei: parsedData.imei, fuel: parsedData.fuelLevel }, 'GPS queued');
}

module.exports = { handleGpsData };