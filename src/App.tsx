// src/App.tsx

import { useState, useEffect, useRef, useMemo } from 'react';
import { useTriageSystem } from './hooks/useTriageSystem';
import { useTelemetry } from './hooks/useTelemetry';
import { getInitialPatients } from './mock/initialPatients';
import { TelemetryControlBar } from './components/dashboard/TelemetryControlBar';
import { PatientRegistrationModal } from './components/forms/PatientRegistrationModal';
import { VitalSignsUpdateModal } from './components/forms/VitalSignsUpdateModal';
import { RoleProvider, useRole } from './context/RoleContext';
import { RoleSelectorView } from './components/auth/RoleSelectorView';
import { TopNavBar } from './components/layout/TopNavBar';
import { NurseDashboard } from './views/NurseDashboard';
import { DoctorDashboard } from './views/DoctorDashboard';
import type { DerivedPatientRecord } from './views/DoctorDashboard';
import { AdminDashboard } from './views/AdminDashboard';
import type { Patient } from './types/triage';
import type { PatientComparator } from './algorithms/sorting';

/**
 * Comparador clínico alineado con el Max-Heap:
 * 1. Mayor priorityScore primero (permite que crisis en telemetría escalen al tope).
 * 2. Desempate estricto por nivel ESI (1 -> 5).
 * 3. Desempate FIFO por hora de llegada.
 */
const compareByClinicalPriority: PatientComparator = (a, b) => {
  if (a.priorityScore !== b.priorityScore) {
    return b.priorityScore - a.priorityScore;
  }
  if (a.esiLevel !== b.esiLevel) {
    return a.esiLevel - b.esiLevel;
  }
  return new Date(a.arrivalTime).getTime() - new Date(b.arrivalTime).getTime();
};

/**
 * Orquestador principal del estado clínico y de roles del Sistema de Triaje
 * del Hospital Isidro Ayora.
 */
function TriageAppContent() {
  const { currentUser } = useRole();

  const {
    waitingQueue,
    attendedHistory,
    alerts,
    averageWaitTimeMinutes,
    registerPatient,
    updatePatientVitals,
    attendNextPatient,
    clearAlerts,
    getSortedWaitingQueue,
  } = useTriageSystem();

  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  // Estado compartido entre Enfermería (deriva) y Médico (recibe en box)
  const [derivedPatients, setDerivedPatients] = useState<DerivedPatientRecord[]>([]);
  const [activeDoctorPatient, setActiveDoctorPatient] = useState<Patient | null>(null);

  const hasLoadedInitialRef = useRef(false);

  // Vista ordenada con MergeSort estable sin mutar el Max-Heap
  const sortedWaitingQueue = useMemo(() => {
    return getSortedWaitingQueue('merge', compareByClinicalPriority);
  }, [waitingQueue, getSortedWaitingQueue]);

  // Motor de telemetría en segundo plano (Web Worker)
  const telemetry = useTelemetry({
    patients: waitingQueue,
    onVitalsUpdate: updatePatientVitals,
  });

  // Carga inicial de pacientes de demostración una sola vez
  useEffect(() => {
    if (hasLoadedInitialRef.current) return;
    hasLoadedInitialRef.current = true;

    const initialPatients = getInitialPatients();
    initialPatients.forEach((p) => {
      registerPatient(p.fullName, p.age, p.esiLevel, p.vitalSigns, p.id);
    });
  }, [registerPatient]);

  // Enfermería extrae la raíz del Max-Heap y la deriva a la bandeja del Médico
  const handleDeriveNextPatient = () => {
    if (waitingQueue.length === 0) return;
    const nextPatient = waitingQueue[0];
    attendNextPatient();
    setDerivedPatients((prev) => [
      { patient: nextPatient, derivedAt: new Date() },
      ...prev,
    ]);
  };

  // Médico toma un paciente derivado y lo ingresa al Box de Atención Clínica
  const handleSelectForConsultation = (patient: Patient) => {
    setActiveDoctorPatient(patient);
    setDerivedPatients((prev) => prev.filter((item) => item.patient.id !== patient.id));
  };

  // Pantalla de acceso si aún no se ha seleccionado un rol
  if (!currentUser) {
    return <RoleSelectorView />;
  }

  // Barra de telemetría reutilizable entre Enfermería y Administración
  const telemetryBar = (
    <TelemetryControlBar
      isRunning={telemetry.isRunning}
      intervalMs={telemetry.intervalMs}
      ticksCount={telemetry.ticksCount}
      lastEvent={telemetry.lastEvent}
      activeMonitors={waitingQueue.length}
      onToggle={telemetry.toggleTelemetry}
      onChangeInterval={telemetry.changeInterval}
      onTriggerCrisis={() => telemetry.triggerCrisisDemo()}
    />
  );

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Barra superior con indicador de cola, telemetría y cambio rápido de rol */}
      <TopNavBar
        waitingCount={waitingQueue.length}
        isTelemetryActive={telemetry.isRunning}
      />

      {/* Vista según el rol activo */}
      <main className="pb-12">
        {currentUser.role === 'enfermeria' && (
          <NurseDashboard
            sortedWaitingQueue={sortedWaitingQueue}
            attendedCount={attendedHistory.length}
            alerts={alerts}
            averageWaitTimeMinutes={averageWaitTimeMinutes}
            onAttendNext={handleDeriveNextPatient}
            onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
            onEditVitals={(patient) => setEditingPatient(patient)}
            onClearAlerts={clearAlerts}
            telemetrySlot={telemetryBar}
          />
        )}

        {currentUser.role === 'medico' && (
          <DoctorDashboard
            derivedPatients={derivedPatients}
            activePatient={activeDoctorPatient}
            alerts={alerts}
            onSelectForConsultation={handleSelectForConsultation}
            onFinishConsultation={() => setActiveDoctorPatient(null)}
            onClearAlerts={clearAlerts}
          />
        )}

        {currentUser.role === 'admin' && (
          <AdminDashboard
            waitingQueue={sortedWaitingQueue}
            history={attendedHistory}
            averageWaitTimeMinutes={averageWaitTimeMinutes}
            telemetrySlot={telemetryBar}
          />
        )}
      </main>

      {/* Modales clínicos compartidos */}
      <PatientRegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onRegister={registerPatient}
      />

      <VitalSignsUpdateModal
        patient={editingPatient}
        isOpen={editingPatient !== null}
        onClose={() => setEditingPatient(null)}
        onUpdate={updatePatientVitals}
      />
    </div>
  );
}

export default function App() {
  return (
    <RoleProvider>
      <TriageAppContent />
    </RoleProvider>
  );
}