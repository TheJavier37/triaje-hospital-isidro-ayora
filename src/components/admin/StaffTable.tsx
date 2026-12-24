import { useState } from 'react';

interface StaffMember {
    id: string;
    name: string;
    specialty: string;
    box: string;
    shift: string;
    active: boolean;
}

const INITIAL_STAFF: StaffMember[] = [
    {
        id: 'MED-001',
        name: 'Dra. Valeria Sarmiento',
        specialty: 'Medicina de Emergencias',
        box: 'Box 1 (Críticos)',
        shift: '07:00 - 19:00',
        active: true,
    },
    {
        id: 'MED-002',
        name: 'Dr. Andrés Loja',
        specialty: 'Traumatología y Shock',
        box: 'Box 2 (Trauma)',
        shift: '07:00 - 19:00',
        active: true,
    },
    {
        id: 'MED-003',
        name: 'Dra. Camila Paredes',
        specialty: 'Medicina Interna',
        box: 'Box 3 (Observación)',
        shift: '19:00 - 07:00',
        active: false,
    },
    {
        id: 'ENF-004',
        name: 'Lic. Diego Jaramillo',
        specialty: 'Enfermería de Triaje',
        box: 'Estación de Ingreso',
        shift: '07:00 - 19:00',
        active: true,
    },
    ];

    export function StaffTable() {
    const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);

    const toggleStatus = (id: string) => {
        setStaff((prev) =>
        prev.map((member) =>
            member.id === id ? { ...member, active: !member.active } : member
        )
        );
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
            <div>
            <h3 className="text-base font-bold text-slate-100">
                Personal de Guardia — Urgencias
            </h3>
            <p className="text-xs text-slate-400">
                Control de disponibilidad por box clínico
            </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            {staff.filter((s) => s.active).length} Activos
            </span>
        </div>

        <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/70 text-[11px] font-mono uppercase text-slate-400 border-b border-slate-800">
                <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Profesional</th>
                <th className="p-3">Especialidad</th>
                <th className="p-3">Ubicación</th>
                <th className="p-3">Turno</th>
                <th className="p-3 text-right">Estado</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
                {staff.map((member) => (
                <tr key={member.id} className="hover:bg-slate-800/40 transition">
                    <td className="p-3 font-mono text-slate-400">{member.id}</td>
                    <td className="p-3 font-semibold text-slate-100">{member.name}</td>
                    <td className="p-3 text-slate-300">{member.specialty}</td>
                    <td className="p-3 text-slate-400">{member.box}</td>
                    <td className="p-3 font-mono text-slate-400">{member.shift}</td>
                    <td className="p-3 text-right">
                    <button
                        type="button"
                        onClick={() => toggleStatus(member.id)}
                        className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold border transition ${
                        member.active
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                            : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                        }`}
                    >
                        {member.active ? 'En turno' : 'Descanso'}
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </div>
    );
}