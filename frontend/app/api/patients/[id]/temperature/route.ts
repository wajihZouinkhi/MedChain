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

        console.time(`getTemperatureHistory-${id}`);
        const temperatureHistory = await contract.getTemperatureHistory(BigInt(id));
        console.timeEnd(`getTemperatureHistory-${id}`);

        const temperatures = temperatureHistory.map((record: any) => ({
            temperature: (Number(record.temperature) / 10).toFixed(1), // Convert back to Celsius
            timestamp: new Date(Number(record.timestamp) * 1000).toISOString(),
            notes: record.notes,
        }));

        return NextResponse.json({
            success: true,
            temperatures,
        });
    } catch (error) {
        console.error('Error fetching temperature history:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch temperature history' },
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
        const { temperature, notes } = body;

        if (!temperature) {
            return NextResponse.json(
                { success: false, error: 'Temperature is required' },
                { status: 400 }
            );
        }

        // Convert temperature to integer (e.g., 37.5°C = 375)
        const tempValue = Math.round(parseFloat(temperature) * 10);

        const signer = getSigner(PRIVATE_KEY);
        const contract = getContract(signer);

        const tx = await contract.addTemperature(
            BigInt(id),
            BigInt(tempValue),
            notes || ''
        );

        const receipt = await tx.wait();

        return NextResponse.json({
            success: true,
            transactionHash: receipt.hash,
        });
    } catch (error) {
        console.error('Error adding temperature:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to add temperature' },
            { status: 500 }
        );
    }
}
