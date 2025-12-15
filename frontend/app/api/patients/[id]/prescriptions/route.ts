import { NextRequest, NextResponse } from 'next/server';
import { getContract, getSigner } from '@/lib/ethereum';

const PRIVATE_KEY = process.env.ETHEREUM_PRIVATE_KEY || '0x4f3edf983ac636a65a842ce7c78d9aa706d3b113bce9c46f30d7d21715b23b1d';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const contract = getContract();

    const prescriptions = await contract.getPrescriptions(BigInt(id));

    const formattedPrescriptions = prescriptions.map((presc: any) => ({
      id: presc.id.toString(),
      medication: presc.medication,
      dosage: presc.dosage,
      instructions: presc.instructions,
      timestamp: new Date(Number(presc.timestamp) * 1000).toISOString(),
      doctorName: presc.doctorName,
    }));

    return NextResponse.json({
      success: true,
      prescriptions: formattedPrescriptions,
    });
  } catch (error) {
    console.error('Error fetching prescriptions:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch prescriptions' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { medication, dosage, instructions, doctorName } = body;

    if (!medication || !dosage || !doctorName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const signer = getSigner(PRIVATE_KEY);
    const contract = getContract(signer);

    const tx = await contract.addPrescription(
      BigInt(id),
      medication,
      dosage,
      instructions || '',
      doctorName
    );

    const receipt = await tx.wait();

    return NextResponse.json({
      success: true,
      transactionHash: receipt.hash,
    });
  } catch (error) {
    console.error('Error adding prescription:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add prescription' },
      { status: 500 }
    );
  }
}
