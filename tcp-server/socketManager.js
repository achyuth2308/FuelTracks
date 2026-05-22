const { parseGpsPacket, parseAlertPacket } = require('./parsers/bstplParser');
const { handleGpsData } = require('./handlers/gpsHandler');
const { handleAlert } = require('./handlers/alertHandler');
const C = require('./constants/protocolConstants');
const logger = require('./utils/logger');

const activeDevices = new Map(); // IMEI -> socket

function handleConnection(socket) {
    const remoteAddr = socket.remoteAddress;
    logger.info({ remoteAddr }, 'Device connected');

    socket.buffer = "";

    socket.on('data', (chunk) => {
        socket.buffer += chunk.toString();

        let endIdx;
        while ((endIdx = socket.buffer.indexOf(C.PACKET_END)) !== -1) {
            const packet = socket.buffer.substring(0, endIdx + 1).trim();
            socket.buffer = socket.buffer.substring(endIdx + 1);

            if (!packet.startsWith(C.PACKET_START)) {
                logger.warn({ packet }, 'Malformed packet, no $ start');
                continue;
            }

            logger.debug({ packet }, 'RAW packet');

            try {
                if (packet.startsWith(C.HEADERS.GPS)) {
                    const data = parseGpsPacket(packet);
                    if (data) {
                        activeDevices.set(data.imei, socket);
                        socket.imei = data.imei;
                        handleGpsData(data, socket);
                    }
                } else if (packet.startsWith(C.HEADERS.ALERT)) {
                    const data = parseAlertPacket(packet);
                    if (data) handleAlert(data, socket);
                }
            } catch (e) {
                logger.error({ err: e, packet }, 'Parse error');
            }
        }
    });

    socket.on('close', () => {
        if (socket.imei) activeDevices.delete(socket.imei);
        logger.info({ imei: socket.imei, remoteAddr }, 'Device disconnected');
    });

    socket.on('error', (err) => {
        logger.error({ err, imei: socket.imei }, 'Socket error');
    });
}

module.exports = { handleConnection, activeDevices };