import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage
type DeviceData = {
    deviceId: string;
    receivedAt?: number;
    [key: string]: any;
};

const deviceDataStore: DeviceData[] = [];

/**
 * 1. HEALTH CHECK
 */
app.get('/api/health', (req: Request, res: Response) => {
    res.json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: Date.now(),
        apiUrl: process.env.VITE_API_URL || 'http://localhost:3000',
    });
});

/**
 * 2. RECEIVE DATA FROM ESP32
 */
app.post('/api/device-data', (req: Request, res: Response) => {
    const data: DeviceData = req.body;

    if (!data.deviceId) {
        return res.status(400).json({
            status: 'error',
            message: 'deviceId is required',
        });
    }

    const record: DeviceData = {
        ...data,
        receivedAt: Date.now(),
    };

    deviceDataStore.push(record);

    console.log('New data:', record);

    res.json({
        status: 'ok',
        stored: true,
    });
});

/**
 * 3. GET ALL DEVICE DATA
 */
app.get('/api/device-data', (req: Request, res: Response) => {
    res.json({
        count: deviceDataStore.length,
        data: deviceDataStore,
    });
});

/**
 * START SERVER
 */
const PORT: number = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
});