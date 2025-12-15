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

    const messages = await contract.getMessages(BigInt(id));

    const formattedMessages = messages.map((msg: any) => ({
      id: msg.id.toString(),
      senderName: msg.senderName,
      content: msg.content,
      timestamp: new Date(Number(msg.timestamp) * 1000).toISOString(),
      isFromDoctor: msg.isFromDoctor,
    }));

    return NextResponse.json({
      success: true,
      messages: formattedMessages,
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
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
    const { content, senderName, isFromDoctor } = body;

    if (!content || !senderName) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const signer = getSigner(PRIVATE_KEY);
    const contract = getContract(signer);

    const tx = await contract.sendMessage(
      BigInt(id),
      content,
      senderName,
      isFromDoctor || false
    );

    const receipt = await tx.wait();

    return NextResponse.json({
      success: true,
      transactionHash: receipt.hash,
    });
  } catch (error) {
    console.error('Error sending message:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
