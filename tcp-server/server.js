const net = require('net');
const cluster = require('cluster');
const os = require('os');
const { handleConnection } = require('./socketManager');
const logger = require('./utils/logger');

const PORT = process.env.TCP_PORT || 5055;
const HOST = '0.0.0.0';

// PM2 cluster mode: run 1 instance per CPU core
if (cluster.isPrimary && process.env.NODE_ENV === 'production') {
    const cpuCount = os.cpus().length;
    logger.info(`Primary ${process.pid} starting ${cpuCount} workers`);

    for (let i = 0; i < cpuCount; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        logger.error(`Worker ${worker.process.pid} died. Restarting...`);
        cluster.fork();
    });
} else {
    // Worker process: actual TCP server
    const server = net.createServer();

    server.on('connection', (socket) => {
        handleConnection(socket);
    });

    server.on('error', (err) => {
        logger.error('TCP Server Error:', err.message);
    });

    server.listen(PORT, HOST, () => {
        logger.info(`BSTPL TCP Server started on ${HOST}:${PORT} | PID: ${process.pid}`);
    });

    // Graceful shutdown
    process.on('SIGINT', () => {
        logger.info('SIGINT received. Closing server...');
        server.close(() => {
            logger.info('TCP Server closed');
            process.exit(0);
        });
    });
}