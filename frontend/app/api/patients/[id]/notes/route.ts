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

    const notes = await contract.getClinicalNotes(BigInt(id));

    const formattedNotes = notes.map((note: any) => ({
      id: note.id.toString(),
      content: note.content,
      timestamp: new Date(Number(note.timestamp) * 1000).toISOString(),
      doctorName: note.doctorName,
    }));

    return NextResponse.json({
      success: true,
      notes: formattedNotes,
    });
  } catch (error) {
    console.error('Error fetching notes:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch notes' },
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
    const { content, doctorName } = body;

    if (!content || !doctorName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const signer = getSigner(PRIVATE_KEY);
    const contract = getContract(signer);

    const tx = await contract.addClinicalNote(
      BigInt(id),
      content,
      doctorName
    );

    const receipt = await tx.wait();

    return NextResponse.json({
      success: true,
      transactionHash: receipt.hash,
    });
  } catch (error) {
    console.error('Error adding note:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add note' },
      { status: 500 }
    );
  }
}
