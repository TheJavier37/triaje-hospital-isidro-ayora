import type { VitalSigns } from './triage';

export interface MonitoredPatient {
    id: string;
    fullName: string;
    vitalSigns: VitalSigns;
}

export type TelemetryCommand =
    | { type: 'START'; intervalMs: number }
    | { type: 'STOP' }
    | { type: 'SET_INTERVAL'; intervalMs: number }
    | { type: 'SYNC_PATIENTS'; patients: MonitoredPatient[] }
    | { type: 'TRIGGER_CRISIS'; patientId?: string };

export interface TelemetryReadingEvent {
    type: 'VITALS_READING';
    patientId: string;
    patientName: string;
    vitalSigns: VitalSigns;
    isAcuteCrisis: boolean;
    shockIndex: number;
    timestamp: number;
}