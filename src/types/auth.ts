// src/types/auth.ts

export type UserRole = 'enfermeria' | 'medico' | 'admin';

export interface UserSession {
    id: string;
    name: string;
    role: UserRole;
    title: string;
    area: string;
    shift: string;
}

export const DEMO_USERS: Record<UserRole, UserSession> = {
    enfermeria: {
        id: 'ENF-004',
        name: 'Lic. Diego Jaramillo',
        role: 'enfermeria',
        title: 'Enfermería de Triaje',
        area: 'Estación de Ingreso y Monitoreo — Hospital Isidro Ayora',
        shift: '07:00 - 19:00',
    },
    medico: {
        id: 'MED-001',
        name: 'Dra. Valeria Sarmiento',
        role: 'medico',
        title: 'Médico de Urgencias',
        area: 'Box de Atención Clínica — Hospital Isidro Ayora',
        shift: 'Turno Rotativo',
    },
    admin: {
        id: 'ADM-001',
        name: 'Ing. Roberto Cueva',
        role: 'admin',
        title: 'Administrador del Sistema',
        area: 'Jefatura de Operaciones y Auditoría',
        shift: 'Supervisión 24/7',
    },
};