# MedChain - Blockchain Medical Records System

A decentralized medical records management system built on Ethereum blockchain, providing secure and transparent patient data management.

## 🏥 Overview

MedChain is a comprehensive healthcare application that leverages blockchain technology to ensure secure, immutable, and transparent medical record management. The system allows healthcare providers to manage patient information, medical records, prescriptions, clinical notes, and communication in a decentralized manner.

## 🚀 Features

- **Patient Management**: Add and manage patient profiles with demographic information
- **Medical Records**: Store and retrieve comprehensive medical histories
- **Temperature Tracking**: Monitor and record patient vital signs over time
- **Prescription Management**: Digital prescription creation and tracking
- **Clinical Notes**: Secure doctor-patient communication and notes
- **Messaging System**: Real-time communication between doctors and patients
- **Blockchain Security**: Immutable records stored on Ethereum blockchain
- **Responsive UI**: Modern Next.js frontend with dark/light theme support

## 🏗️ Architecture

The project consists of three main components:

### 1. Smart Contracts (`/truffle`)
- **MedicalRecords.sol**: Core smart contract managing all medical data
- Built with Solidity ^0.8.19
- Deployed using Truffle framework

### 2. Frontend (`/frontend`)
- **Next.js 16**: React-based web application
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Modern styling framework
- **Ethers.js & Web3.js**: Blockchain interaction libraries
- **Vitest**: Testing framework with property-based testing support

### 3. Blockchain Network
- **Ganache**: Local Ethereum development blockchain
- **Docker**: Containerized development environment

## 📋 Prerequisites

Before running this project, make sure you have:

- [Docker](https://www.docker.com/get-started) installed
- [Docker Compose](https://docs.docker.com/compose/install/) installed
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/) for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd MedChain
```

### 2. Start the Application
```bash
# Start all services (Ganache, Truffle, Frontend)
npm start

# Or build and start
npm run build
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Ganache RPC**: http://localhost:8545
- **Blockchain Network ID**: 1337

## 🛠️ Development

### Available Scripts

#### Root Level Commands
```bash
npm start          # Start all services
npm run build      # Build and start all services
npm stop           # Stop all services
npm restart        # Restart all services
npm run logs       # View all logs
npm run clean      # Clean up volumes and containers
npm run status     # Check service status
```

#### Service-Specific Logs
```bash
npm run logs:frontend  # Frontend logs only
npm run logs:truffle   # Truffle logs only
npm run logs:ganache   # Ganache logs only
```

### Development Workflow

1. **Smart Contract Development**:
   ```bash
   cd truffle
   npm run compile    # Compile contracts
   npm run migrate    # Deploy contracts
   npm run test       # Run contract tests
   ```

2. **Frontend Development**:
   ```bash
   cd frontend
   npm run dev        # Start development server
   npm run test       # Run tests
   npm run lint       # Lint code
   ```

### Environment Configuration

The application uses the following default configuration:

- **Ganache Network**: 
  - Network ID: 1337
  - RPC URL: http://localhost:8545
  - Gas Limit: 10,000,000
  - Default Balance: 1000 ETH per account
  - Accounts: 10 pre-funded accounts

- **Mnemonic**: `myth like bonus scare over problem client lizard pioneer submit female collect`

## 📊 Smart Contract Details

### MedicalRecords Contract

The core smart contract provides the following functionality:

#### Data Structures
- **Patient**: Basic patient information and demographics
- **TemperatureRecord**: Vital signs tracking
- **Message**: Doctor-patient communication
- **Prescription**: Medication and dosage information
- **ClinicalNote**: Medical observations and notes

#### Key Functions
- `addPatient()`: Register new patients
- `addTemperature()`: Record vital signs
- `sendMessage()`: Enable communication
- `addPrescription()`: Create prescriptions
- `addClinicalNote()`: Add medical notes
- `getPatient()`: Retrieve patient data
- `getTemperatureHistory()`: View vital signs history

## 🧪 Testing

The project includes comprehensive testing:

### Frontend Testing
```bash
cd frontend
npm run test       # Run all tests
npm run test:ui    # Run tests with UI
npm run test:run   # Run tests once
```

### Smart Contract Testing
```bash
cd truffle
npm run test       # Run Truffle tests
```

### Testing Features
- **Unit Tests**: Component and function testing
- **Property-Based Testing**: Using fast-check library
- **Integration Tests**: End-to-end workflow testing

## 🔧 Configuration

### Docker Services

The `docker-compose.yml` configures three services:

1. **Ganache**: Ethereum development blockchain
2. **Truffle**: Smart contract compilation and deployment
3. **Frontend**: Next.js web application

### Environment Variables

Key environment variables:

- `NEXT_PUBLIC_ETHEREUM_RPC_URL`: Client-side blockchain URL
- `ETHEREUM_RPC_URL`: Server-side blockchain URL
- `NEXT_PUBLIC_USE_ARTIFACT`: Use contract artifacts for addresses

## 📁 Project Structure

```
MedChain/
├── docker-compose.yml          # Docker services configuration
├── package.json               # Root package configuration
├── README.md                  # This file
├── ganache_data/             # Blockchain data persistence
├── frontend/                 # Next.js frontend application
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   ├── lib/                # Utilities and types
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
└── truffle/                 # Blockchain smart contracts
    ├── contracts/          # Solidity contracts
    ├── migrations/         # Deployment scripts
    ├── build/             # Compiled contracts
    └── package.json       # Truffle dependencies
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Write tests for new features
- Use conventional commit messages
- Ensure all tests pass before submitting PR
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 3000 and 8545 are available
2. **Docker Issues**: Try `npm run clean` to reset containers
3. **Contract Deployment**: Check Ganache is running before deploying
4. **Frontend Connection**: Verify RPC URL configuration

### Getting Help

- Check the [Issues](../../issues) page for known problems
- Review Docker logs: `npm run logs`
- Ensure all prerequisites are installed

## 🔮 Future Enhancements

- [ ] Multi-signature wallet integration
- [ ] IPFS integration for large file storage
- [ ] Mobile application development
- [ ] Advanced analytics dashboard
- [ ] Integration with existing EHR systems
- [ ] Multi-language support
- [ ] Advanced access control and permissions

---

**Built with ❤️ using Ethereum, Next.js, and modern web technologies**