import type { MonitoredPatient, TelemetryCommand, TelemetryReadingEvent } from '../types/telemetry';
import type { VitalSigns } from '../types/triage';

let patients: MonitoredPatient[] = [];
let timerId: ReturnType<typeof setInterval> | null = null;
let intervalMs = 3000;

const clamp = (val: number, min: number, max: number) =>
    Math.min(max, Math.max(min, val));

function driftVitals(v: VitalSigns, forceCrisis: boolean): { next: VitalSigns; isAcuteCrisis: boolean } {
    // 15% de probabilidad de deterioro agudo espontáneo o forzado manualmente
    const triggerCrisis = forceCrisis || Math.random() < 0.15;

    if (triggerCrisis) {
        return {
        isAcuteCrisis: true,
        next: {
            heartRate: clamp(Math.round(v.heartRate + 25 + Math.random() * 20), 132, 175),
            saturation: clamp(Math.round(v.saturation - (8 + Math.random() * 6)), 78, 86),
            systolicBP: clamp(Math.round(v.systolicBP - (20 + Math.random() * 15)), 70, 88),
            diastolicBP: clamp(Math.round(v.diastolicBP - 10), 45, 65),
            temperature: Number(clamp(v.temperature + 0.4, 35.0, 41.0).toFixed(1)),
            respiratoryRate: clamp(Math.round(v.respiratoryRate + 8), 26, 38),
        },
        };
    }

    // Fluctuación fisiológica normal
    const delta = (range: number) => Math.round((Math.random() * 2 - 1) * range);

    return {
        isAcuteCrisis: false,
        next: {
        heartRate: clamp(v.heartRate + delta(4), 50, 150),
        saturation: clamp(v.saturation + delta(1), 82, 100),
        systolicBP: clamp(v.systolicBP + delta(5), 75, 190),
        diastolicBP: clamp(v.diastolicBP + delta(3), 45, 110),
        temperature: Number(clamp(v.temperature + (Math.random() * 0.2 - 0.1), 35.0, 40.5).toFixed(1)),
        respiratoryRate: clamp(v.respiratoryRate + delta(2), 12, 34),
        },
    };
    }

function emitReading(targetId?: string, forceCrisis = false) {
    if (patients.length === 0) return;

    const target = targetId
        ? patients.find((p) => p.id === targetId)
        : patients[Math.floor(Math.random() * patients.length)];

    if (!target) return;

    const { next, isAcuteCrisis } = driftVitals(target.vitalSigns, forceCrisis);
    target.vitalSigns = next;

    const shockIndex = Number((next.heartRate / Math.max(next.systolicBP, 1)).toFixed(2));

    const event: TelemetryReadingEvent = {
        type: 'VITALS_READING',
        patientId: target.id,
        patientName: target.fullName,
        vitalSigns: next,
        isAcuteCrisis: isAcuteCrisis || shockIndex >= 1.0,
        shockIndex,
        timestamp: Date.now(),
    };

    self.postMessage(event);
}

function startLoop() {
    if (timerId !== null) clearInterval(timerId);
    timerId = setInterval(() => emitReading(), intervalMs);
    }

    function stopLoop() {
    if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
    }
}

self.onmessage = (e: MessageEvent<TelemetryCommand>) => {
    const cmd = e.data;
    switch (cmd.type) {
        case 'SYNC_PATIENTS':
        patients = cmd.patients.map((p) => ({ ...p, vitalSigns: { ...p.vitalSigns } }));
        break;
        case 'START':
        intervalMs = cmd.intervalMs;
        startLoop();
        break;
        case 'STOP':
        stopLoop();
        break;
        case 'SET_INTERVAL':
        intervalMs = cmd.intervalMs;
        if (timerId !== null) startLoop();
        break;
        case 'TRIGGER_CRISIS':
        emitReading(cmd.patientId, true);
        break;
    }
};