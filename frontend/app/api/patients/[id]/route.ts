import { NextRequest, NextResponse } from 'next/server';
import { getContract } from '@/lib/ethereum';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const contract = getContract();

        const patient = await contract.getPatient(BigInt(id));

        return NextResponse.json({
            success: true,
            patient: {
                id: patient.id.toString(),
                name: patient.name,
                age: patient.age.toString(),
                gender: patient.gender,
                medicalDescription: patient.medicalDescription,
                createdAt: new Date(Number(patient.createdAt) * 1000).toISOString(),
            },
        });
    } catch (error) {
        console.error('Error fetching patient:', error);
        return NextResponse.json(
            { success: false, error: 'Patient not found' },
            { status: 404 }
        );
    }
}
