import { NextRequest, NextResponse } from 'next/server';
import { getContract, getSigner } from '@/lib/ethereum';

// Private key from Ganache (first account) - ONLY FOR DEVELOPMENT
const PRIVATE_KEY = process.env.ETHEREUM_PRIVATE_KEY || '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d';

export async function GET() {
    try {
        console.log('Fetching all patients...');
        console.time('getAllPatients');
        const contract = getContract();
        const patientIds = await contract.getAllPatients();
        console.timeEnd('getAllPatients');
        console.log(`Found ${patientIds.length} patients`);

        console.time('fetchPatientDetails');
        const patients = await Promise.all(
            patientIds.map(async (id: bigint) => {
                const patient = await contract.getPatient(id);
                return {
                    id: patient.id.toString(),
                    name: patient.name,
                    age: patient.age.toString(),
                    gender: patient.gender,
                    medicalDescription: patient.medicalDescription,
                    createdAt: new Date(Number(patient.createdAt) * 1000).toISOString(),
                };
            })
        );
        console.timeEnd('fetchPatientDetails');

        return NextResponse.json({ success: true, patients });
    } catch (error) {
        console.error('Error fetching patients:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch patients' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, age, gender, medicalDescription } = body;

        if (!name || !age || !gender) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const signer = getSigner(PRIVATE_KEY);
        const contract = getContract(signer);

        console.log('Sending transaction to add patient...');
        const tx = await contract.addPatient(
            name,
            BigInt(age),
            gender,
            medicalDescription || '',
            { gasLimit: 500000 } // Explicit gas limit
        );

        console.log(`Transaction sent: ${tx.hash}`);
        const receipt = await tx.wait();
        console.log(`Transaction confirmed in block ${receipt.blockNumber}`);

        // Get the patient ID from the event
        const event = receipt.logs.find((log: any) => {
            try {
                const parsed = contract.interface.parseLog(log);
                return parsed?.name === 'PatientAdded';
            } catch {
                return false;
            }
        });

        let patientId = '0';
        if (event) {
            const parsed = contract.interface.parseLog(event);
            patientId = parsed?.args?.patientId?.toString() || '0';
        }

        return NextResponse.json({
            success: true,
            patientId,
            transactionHash: receipt.hash,
        });
    } catch (error: any) {
        console.error('Error adding patient:', error);
        // Return more detailed error info
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to add patient',
                details: error.message || JSON.stringify(error)
            },
            { status: 500 }
        );
    }
}
