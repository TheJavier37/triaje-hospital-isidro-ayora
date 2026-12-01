import { useEffect, useRef, useState, useCallback } from 'react';
import type { Patient, VitalSigns } from '../types/triage';
import type { TelemetryCommand, TelemetryReadingEvent } from '../types/telemetry';

interface UseTelemetryOptions {
    patients: Patient[];
    onVitalsUpdate: (patientId: string, vitals: VitalSigns) => void;
}

export function useTelemetry({ patients, onVitalsUpdate }: UseTelemetryOptions) {
    const [isRunning, setIsRunning] = useState(false);
    const [intervalMs, setIntervalMs] = useState(3000);
    const [ticksCount, setTicksCount] = useState(0);
    const [lastEvent, setLastEvent] = useState<TelemetryReadingEvent | null>(null);

    const workerRef = useRef<Worker | null>(null);
    const onUpdateRef = useRef(onVitalsUpdate);
    onUpdateRef.current = onVitalsUpdate;

    // Inicializar Web Worker (sintaxis nativa de Vite) y limpiar al desmontar
    useEffect(() => {
        const worker = new Worker(
        new URL('../workers/telemetryWorker.ts', import.meta.url),
        { type: 'module' }
        );

        worker.onmessage = (e: MessageEvent<TelemetryReadingEvent>) => {
        const event = e.data;
        if (event.type === 'VITALS_READING') {
            setTicksCount((c) => c + 1);
            setLastEvent(event);
            onUpdateRef.current(event.patientId, event.vitalSigns);
        }
        };

        workerRef.current = worker;

        return () => {
        worker.postMessage({ type: 'STOP' } satisfies TelemetryCommand);
        worker.terminate();
        workerRef.current = null;
        };
    }, []);

    // Sincronizar snapshot de pacientes activos hacia el Worker
    useEffect(() => {
        if (!workerRef.current) return;
        const payload: TelemetryCommand = {
        type: 'SYNC_PATIENTS',
        patients: patients.map((p) => ({
            id: p.id,
            fullName: p.fullName,
            vitalSigns: p.vitalSigns,
        })),
        };
        workerRef.current.postMessage(payload);
    }, [patients]);

    const toggleTelemetry = useCallback(() => {
        if (!workerRef.current) return;
        setIsRunning((prev) => {
        const next = !prev;
        const cmd: TelemetryCommand = next
            ? { type: 'START', intervalMs }
            : { type: 'STOP' };
        workerRef.current?.postMessage(cmd);
        return next;
        });
    }, [intervalMs]);

    const changeInterval = useCallback((ms: number) => {
        setIntervalMs(ms);
        workerRef.current?.postMessage({ type: 'SET_INTERVAL', intervalMs: ms } satisfies TelemetryCommand);
    }, []);

    const triggerCrisisDemo = useCallback((patientId?: string) => {
        workerRef.current?.postMessage({ type: 'TRIGGER_CRISIS', patientId } satisfies TelemetryCommand);
    }, []);

    return {
        isRunning,
        intervalMs,
        ticksCount,
        lastEvent,
        toggleTelemetry,
        changeInterval,
        triggerCrisisDemo,
    };
}