import { useMemo } from "react";
import { mockDevices } from "../data/mockDevices";
import type { IoTDevice } from "../types/device";

export function useDevices() {
  const devices = mockDevices;

  const summary = useMemo(() => {
    const online = devices.filter((d) => d.status === "online").length;
    const avgTemp =
      devices.reduce((sum, d) => sum + d.temperature, 0) / devices.length;
    const lowBattery = devices.filter((d) => d.battery < 20).length;

    return { total: devices.length, online, avgTemp, lowBattery };
  }, [devices]);

  function getDeviceById(id: string): IoTDevice | undefined {
    return devices.find((d) => d.id === id);
  }

  return { devices, summary, getDeviceById };
}
