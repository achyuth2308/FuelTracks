// tcp-server/parsers/bstplParser.js
const { validateBSTPLPacket } = require('./packetValidator');
const logger = require('../utils/logger');

const PROTOCOL_COMMANDS = {
    GPS: '10',
    ALERT: '11',
    LOGIN: '17',
    HEARTBEAT: '18',
    RESPONSE: '30'
};

function parseTimestamp(dateStr, timeStr) {
    // dateStr: DDMMYY, timeStr: HHMMSS
    if (!dateStr || !timeStr || dateStr.length !== 6 || timeStr.length !== 6) {
        return null;
    }
    const day = dateStr.substring(0, 2);
    const month = dateStr.substring(2, 4);
    const year = `20${dateStr.substring(4, 6)}`;
    const hour = timeStr.substring(0, 2);
    const minute = timeStr.substring(2, 4);
    const second = timeStr.substring(4, 6);
    // Return UTC ISO string. Device time is UTC.
    return new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}Z`);
}

function parseLocation(latStr, latDir, lonStr, lonDir) {
    if (!latStr || !lonStr) return null;
    let lat = parseFloat(latStr) / 100;
    let lon = parseFloat(lonStr) / 100;
    lat = Math.floor(lat) + (lat - Math.floor(lat)) * 100 / 60;
    lon = Math.floor(lon) + (lon - Math.floor(lon)) * 100 / 60;
    if (latDir === 'S') lat = -lat;
    if (lonDir === 'W') lon = -lon;
    return { lat, lon };
}

function parse(rawPacket) {
    const data = rawPacket.slice(1, -1); // remove $ and #
    const parts = data.split(',');

    const validation = validateBSTPLPacket(parts, rawPacket);
    if (!validation.valid) {
        logger.warn({ reason: validation.reason, packet: rawPacket }, 'Dropped invalid packet');
        return null; // Drop it
    }

    const command = parts[0];
    const result = { command, raw: rawPacket };

    if (command === PROTOCOL_COMMANDS.GPS || command === PROTOCOL_COMMANDS.ALERT) {
        const p = parts;
        result.type = command === '10' ? 'gps' : 'alert';
        result.imei = p[1];
        result.status = p[2];
        result.timestamp = parseTimestamp(p[3], p[4]);
        result.location = parseLocation(p[5], p[6], p[7], p[8]);
        result.speed = parseFloat(p[9]) || 0;
        result.course = parseFloat(p[10]) || 0;
        result.mileage = parseInt(p[11], 10) || 0;
        result.ignition = p[13] === '1';
        result.battery = parseFloat(p[15]);
        result.mainPower = parseFloat(p[17]);
        result.fuelVoltage = parseFloat(p[19]);
    }

    if (command === PROTOCOL_COMMANDS.LOGIN) {
        result.type = 'login';
        result.imei = parts[1];
    }

    if (command === PROTOCOL_COMMANDS.HEARTBEAT) {
        result.type = 'heartbeat';
        result.imei = parts[1];
    }

    return result;
}

module.exports = { parse, PROTOCOL_COMMANDS };