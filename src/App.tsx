import { useState } from "react";
import { Dashboard } from "./pages/Dashboard";
import { DeviceDetail } from "./pages/DeviceDetail";
import { useDevices } from "./hooks/useDevices";

function App() {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const { getDeviceById } = useDevices();

  const selectedDevice = selectedDeviceId
    ? getDeviceById(selectedDeviceId)
    : undefined;

  if (selectedDevice) {
    return (
      <DeviceDetail
        device={selectedDevice}
        onBack={() => setSelectedDeviceId(null)}
      />
    );
  }

  return <Dashboard onSelectDevice={setSelectedDeviceId} />;
}

export default App;
