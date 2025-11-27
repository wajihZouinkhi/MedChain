export interface Patient {
    id: string;
    name: string;
    age: string;
    gender: string;
    medicalDescription: string;
    createdAt: string;
}

export interface TemperatureRecord {
    temperature: string;
    timestamp: string;
    notes: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
}
