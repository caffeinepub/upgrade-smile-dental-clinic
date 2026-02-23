import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AppointmentRequest {
    insuranceProvider?: string;
    appointmentType: string;
    preferredDateTime: string;
    contactEmail: string;
    patientName: string;
}
export interface backendInterface {
    getAllAppointments(): Promise<Array<AppointmentRequest>>;
    submitAppointmentRequest(patientName: string, typeOfAppointment: string, insuranceProvider: string, preferredDateTime: string, contactEmail: string): Promise<void>;
}
