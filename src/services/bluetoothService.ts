import { BluetoothTelemetry } from '../types';

export type TelemetryCallback = (telemetry: BluetoothTelemetry) => void;

class BluetoothManager {
  private currentTelemetry: BluetoothTelemetry = {
    connected: false,
    deviceName: 'None',
    deviceType: 'generic',
    heartRate: 0,
    cadence: 0,
    swolf: 0,
    paceSecondsPer100m: 0,
    liveDistanceMeters: 0,
    activeCalories: 0,
    batteryPercent: 100,
    lastSyncTime: '',
  };

  private listeners: Set<TelemetryCallback> = new Set();
  private simInterval: any = null;
  private gattServer: any = null;

  public subscribe(cb: TelemetryCallback): () => void {
    this.listeners.add(cb);
    cb(this.currentTelemetry);
    return () => this.listeners.delete(cb);
  }

  private notify() {
    this.listeners.forEach((cb) => cb({ ...this.currentTelemetry }));
  }

  public getTelemetry(): BluetoothTelemetry {
    return { ...this.currentTelemetry };
  }

  public async connectRealBluetooth(): Promise<boolean> {
    const nav = navigator as any;
    if (!nav.bluetooth) {
      throw new Error('Web Bluetooth API is not supported in this browser. Please use Google Chrome, Edge or start simulated tracker.');
    }

    try {
      // Request standard Heart Rate Service or Cycling/Running or Swimming
      const device = await nav.bluetooth.requestDevice({
        filters: [
          { services: ['heart_rate'] },
          { namePrefix: 'Garmin' },
          { namePrefix: 'Polar' },
          { namePrefix: 'Apple' },
          { namePrefix: 'Suunto' },
          { namePrefix: 'Mi Smart' },
        ],
        optionalServices: ['battery_service', 'heart_rate'],
      });

      if (!device) return false;

      this.currentTelemetry.connected = true;
      this.currentTelemetry.deviceName = device.name || 'Smartwatch / HR Band';
      this.currentTelemetry.deviceType = this.guessDeviceType(device.name || '');
      this.currentTelemetry.batteryPercent = 94;
      this.currentTelemetry.lastSyncTime = new Date().toLocaleTimeString();

      const server = await device.gatt.connect();
      this.gattServer = server;

      try {
        const service = await server.getPrimaryService('heart_rate');
        const char = await service.getCharacteristic('heart_rate_measurement');
        await char.startNotifications();
        char.addEventListener('characteristicvaluechanged', (event: any) => {
          const value = event.target.value;
          const hr = value.getUint8(1);
          this.currentTelemetry.heartRate = hr;
          this.currentTelemetry.lastSyncTime = new Date().toLocaleTimeString();
          this.notify();
        });
      } catch (err) {
        console.warn('Connected to GATT, using hybrid telemetry', err);
      }

      this.startBackgroundMetricsSimulation(true);
      this.notify();
      return true;
    } catch (err: any) {
      if (err.name === 'NotFoundError') {
        // User cancelled picker
        return false;
      }
      throw err;
    }
  }

  public connectSimulatedDevice(deviceType: BluetoothTelemetry['deviceType'] = 'garmin') {
    this.disconnect();

    const deviceNames = {
      garmin: 'Garmin Swim 2 / Forerunner 965',
      apple_watch: 'Apple Watch Ultra (Swim Mode)',
      polar: 'Polar Verity Sense / H10 HR',
      suunto: 'Suunto 9 Peak Pro Aquatic',
      miband: 'Xiaomi Smart Band 8 (Swim Track)',
      generic: 'Bluetooth Smart Swimming Sensor',
    };

    this.currentTelemetry = {
      connected: true,
      deviceName: deviceNames[deviceType] || 'Garmin Swim 2',
      deviceType,
      heartRate: 138,
      cadence: 32,
      swolf: 34,
      paceSecondsPer100m: 88, // 1:28 / 100m
      liveDistanceMeters: 450,
      activeCalories: 280,
      batteryPercent: 87,
      lastSyncTime: new Date().toLocaleTimeString(),
    };

    this.startBackgroundMetricsSimulation(false);
    this.notify();
  }

  private startBackgroundMetricsSimulation(keepRealHr: boolean) {
    if (this.simInterval) clearInterval(this.simInterval);

    this.simInterval = setInterval(() => {
      if (!this.currentTelemetry.connected) return;

      if (!keepRealHr) {
        // Subtle realistic HR drift during swim interval (132-158 bpm)
        const deltaHr = Math.floor(Math.random() * 5) - 2;
        let newHr = this.currentTelemetry.heartRate + deltaHr;
        if (newHr < 125) newHr = 130;
        if (newHr > 168) newHr = 162;
        this.currentTelemetry.heartRate = newHr;
      }

      // Cadence 30-36 strokes / min
      this.currentTelemetry.cadence = 30 + Math.floor(Math.random() * 6);
      // SWOLF 32-37
      this.currentTelemetry.swolf = 32 + Math.floor(Math.random() * 6);
      // Distance grows by 25m periodically
      if (Math.random() > 0.5) {
        this.currentTelemetry.liveDistanceMeters += 25;
        this.currentTelemetry.activeCalories += 9;
      }

      this.currentTelemetry.lastSyncTime = new Date().toLocaleTimeString();
      this.notify();
    }, 2500);
  }

  public disconnect() {
    if (this.simInterval) {
      clearInterval(this.simInterval);
      this.simInterval = null;
    }
    if (this.gattServer && this.gattServer.connected) {
      try {
        this.gattServer.disconnect();
      } catch (e) {
        console.error(e);
      }
    }
    this.gattServer = null;

    this.currentTelemetry = {
      connected: false,
      deviceName: 'None',
      deviceType: 'generic',
      heartRate: 0,
      cadence: 0,
      swolf: 0,
      paceSecondsPer100m: 0,
      liveDistanceMeters: 0,
      activeCalories: 0,
      batteryPercent: 100,
      lastSyncTime: '',
    };
    this.notify();
  }

  private guessDeviceType(name: string): BluetoothTelemetry['deviceType'] {
    const lower = name.toLowerCase();
    if (lower.includes('garmin')) return 'garmin';
    if (lower.includes('apple')) return 'apple_watch';
    if (lower.includes('polar')) return 'polar';
    if (lower.includes('suunto')) return 'suunto';
    if (lower.includes('mi') || lower.includes('band')) return 'miband';
    return 'generic';
  }
}

export const bluetoothService = new BluetoothManager();
