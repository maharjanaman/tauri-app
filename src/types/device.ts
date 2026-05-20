export type DeviceStatus = "online" | "offline";

export interface IoTDevice {
  id: string;
  name: string;
  location: string;
  status: DeviceStatus;
  temperature: number;
  humidity: number;
  battery: number;
  lastSeen: string;
}
