export type DeviceData = {
  receivedAt: number;
  temperature: number;
  humidity: number;
  deviceId: string;
};

export type GroupedDeviceData = {
  timestamp: number;
  temperature: number;
  humidity: number;
};