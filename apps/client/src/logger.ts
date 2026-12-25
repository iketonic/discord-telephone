import { hostname } from 'node:os';
import pino, { TransportBaseOptions, TransportMultiOptions, TransportPipelineOptions, TransportSingleOptions } from 'pino';

type Transport = TransportMultiOptions | TransportSingleOptions | TransportPipelineOptions

const devTransport: Transport = {
    target: "pino-pretty",
    options: { colorize: true }
}

// const prodTransport: Transport = 

const logger = pino({
    level: "info",
    timestamp: pino.stdTimeFunctions.isoTime,
    base: { pid: process.pid, hostname: hostname() },
    transport: process.env.NODE_ENV === "development" ? devTransport : undefined
})

export default logger;