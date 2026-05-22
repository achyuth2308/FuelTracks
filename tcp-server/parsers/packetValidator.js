// tcp-server/parsers/packetValidator.js
const logger = require('../utils/logger');

const IMEI_REGEX = /^\d{15}$/;
const VALID_COMMANDS = new Set(['10', '11', '17', '18', '30']);

function isValidIMEI(imei) {
    return IMEI_REGEX.test(imei);
}

function isValidCommand(cmd) {
    return VALID_COMMANDS.has(cmd);
}

function isValidGpsStatus(status) {
    // 'A' = valid GPS, 'L' = last known/GPS lost
    return status === 'A' || status === 'L';
}

function validateBSTPLPacket(parts, rawPacket) {
    // parts = ['10', '867322035109198', 'A',...]
    if (parts.length < 15) {
        return { valid: false, reason: 'Packet too short' };
    }

    const [cmd, imei, status] = parts;

    if (!isValidCommand(cmd)) {
        return { valid: false, reason: `Unknown command: ${cmd}` };
    }

    if (!isValidIMEI(imei)) {
        return { valid: false, reason: `Invalid IMEI: ${imei}` };
    }

    if (!isValidGpsStatus(status)) {
        return { valid: false, reason: `Invalid GPS status: ${status}` };
    }

    return { valid: true };
}

module.exports = { validateBSTPLPacket };