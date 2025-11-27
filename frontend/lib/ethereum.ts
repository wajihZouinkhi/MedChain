import { ethers } from 'ethers';
import fs from 'fs';
import path from 'path';

// Default to localhost for client-side, but use docker service name for server-side if needed
// In docker-compose, frontend accesses ganache via 'ganache:8545' internally.
const SERVER_RPC_URL = process.env.ETHEREUM_RPC_URL || 'http://ganache:8545';
const CLIENT_RPC_URL = process.env.NEXT_PUBLIC_ETHEREUM_RPC_URL || 'http://localhost:8545';

// Determine which URL to use based on environment (Server vs Client)
const RPC_URL = typeof window === 'undefined' ? SERVER_RPC_URL : CLIENT_RPC_URL;

// Path to the contract artifact mounted via Docker volume
const ARTIFACT_PATH = path.join(process.cwd(), 'lib', 'contracts', 'MedicalRecords.json');

let cachedAbi: any = null;
let cachedAddress: string = '';

function loadContractArtifact() {
    if (cachedAbi && cachedAddress) {
        return { abi: cachedAbi, address: cachedAddress };
    }

    try {
        // Try to read from the mounted volume first
        if (fs.existsSync(ARTIFACT_PATH)) {
            console.log(`Loading artifact from: ${ARTIFACT_PATH}`);
            const artifact = JSON.parse(fs.readFileSync(ARTIFACT_PATH, 'utf8'));
            cachedAbi = artifact.abi;

            // Get the address from the latest network deployment
            const networkId = Object.keys(artifact.networks)[0]; // Just take the first one (usually 1337)
            if (networkId && artifact.networks[networkId]) {
                cachedAddress = artifact.networks[networkId].address;
                console.log(`Loaded contract from artifact: ${cachedAddress} (Network ID: ${networkId})`);
            } else {
                console.warn(`No network deployment found in artifact for network ID: ${networkId}`);
            }
        } else {
            console.warn(`Artifact file not found at: ${ARTIFACT_PATH}`);
        }
    } catch (error) {
        console.warn('Could not load contract artifact from file system:', error);
    }

    // Fallback to env vars if file load failed
    if (!cachedAddress) {
        console.log('Falling back to environment variable for contract address');
        cachedAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '';
    }

    // Fallback ABI if file load failed (simplified version)
    if (!cachedAbi) {
        console.warn('Using fallback ABI');
        cachedAbi = [
            "function addPatient(string memory _name, uint256 _age, string memory _gender, string memory _medicalDescription) public returns (uint256)",
            "function addTemperature(uint256 _patientId, uint256 _temperature, string memory _notes) public",
            "function getPatient(uint256 _patientId) public view returns (uint256 id, string memory name, uint256 age, string memory gender, string memory medicalDescription, uint256 createdAt)",
            "function getAllPatients() public view returns (uint256[] memory)",
            "function getTemperatureHistory(uint256 _patientId) public view returns (tuple(uint256 temperature, uint256 timestamp, string notes)[] memory)",
            "function getTemperatureCount(uint256 _patientId) public view returns (uint256)",
            "event PatientAdded(uint256 indexed patientId, string name, uint256 age, string gender)",
            "event TemperatureAdded(uint256 indexed patientId, uint256 temperature, uint256 timestamp)"
        ];
    }

    console.log(`Final Contract Address being used: ${cachedAddress}`);
    return { abi: cachedAbi, address: cachedAddress };
}

export function getProvider() {
    return new ethers.JsonRpcProvider(RPC_URL);
}

export function getContract(signerOrProvider?: ethers.Signer | ethers.Provider) {
    const { abi, address } = loadContractArtifact();

    if (!address) {
        throw new Error("Contract address not found. Ensure contracts are deployed and volume is mounted.");
    }

    const provider = signerOrProvider || getProvider();
    return new ethers.Contract(address, abi, provider);
}

export function getSigner(privateKey: string) {
    const provider = getProvider();
    return new ethers.Wallet(privateKey, provider);
}

// Export for client-side usage if needed (though we recommend using API routes)
export const CONTRACT_ABI = loadContractArtifact().abi;
export const CONTRACT_ADDRESS = loadContractArtifact().address;
export { RPC_URL };
