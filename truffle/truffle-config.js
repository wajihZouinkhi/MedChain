module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     // Localhost (default: none)
      port: 8545,            // Ganache default port
      network_id: "1337",    // Any network (default: none)
      gas: 6721975,          // Gas limit
      gasPrice: 20000000000  // 20 gwei
    },
    docker: {
      host: "ganache",       // Docker service name
      port: 8545,
      network_id: "1337",
      gas: 6721975,
      gasPrice: 20000000000
    }
  },

  // Configure compiler
  compilers: {
    solc: {
      version: "0.8.19",      // Fetch exact version from solc-bin
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  },

  // Truffle DB configuration
  db: {
    enabled: false
  },

  // Contract directory
  contracts_directory: './contracts',
  contracts_build_directory: './build/contracts',
  migrations_directory: './migrations'
};
