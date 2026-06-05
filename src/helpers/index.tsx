import { type DeviceData, type GroupedDeviceData } from '../types';

export function groupByMinute(data: DeviceData[]): GroupedDeviceData[] {
    const map = new Map<
        number,
        {
            timestamp: number;
            tempSum: number;
            humSum: number;
            count: number;
        }
    >();

    data.forEach((item) => {
        const minuteTimestamp =
            Math.floor(item.receivedAt / 60000) * 60000;

        if (!map.has(minuteTimestamp)) {
            map.set(minuteTimestamp, {
                timestamp: minuteTimestamp,
                tempSum: 0,
                humSum: 0,
                count: 0,
            });
        }

        const entry = map.get(minuteTimestamp)!;

        entry.tempSum += item.temperature;
        entry.humSum += item.humidity;
        entry.count += 1;
    });

    return Array.from(map.values())
        .sort((a, b) => a.timestamp - b.timestamp)
        .map((x) => ({
            timestamp: x.timestamp,
            temperature: +(x.tempSum / x.count).toFixed(1),
            humidity: +(x.humSum / x.count).toFixed(1),
        }));
}