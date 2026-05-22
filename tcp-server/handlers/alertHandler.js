const { queueAlert } = require('../services/telemetryService');
const logger = require('../utils/logger');

async function handleAlert(parsedData, socket) {
    await queueAlert(parsedData);
    logger.warn({ imei: parsedData.imei, alert: parsedData.alertType }, 'Alert queued');
}

module.exports = { handleAlert };