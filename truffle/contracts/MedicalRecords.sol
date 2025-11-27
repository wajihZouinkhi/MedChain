// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title MedicalRecords
 * @dev Smart contract for managing patient medical records on Ethereum blockchain
 */
contract MedicalRecords {
    
    // Patient structure
    struct Patient {
        uint256 id;
        string name;
        uint256 age;
        string gender;
        string medicalDescription;
        bool exists;
        uint256 createdAt;
    }
    
    // Temperature record structure
    struct TemperatureRecord {
        uint256 temperature; // Temperature in Celsius * 10 (e.g., 37.5°C = 375)
        uint256 timestamp;
        string notes;
    }
    
    // Mappings
    mapping(uint256 => Patient) public patients;
    mapping(uint256 => TemperatureRecord[]) public patientTemperatures;
    
    // State variables
    uint256 public patientCount;
    address public owner;
    
    // Events
    event PatientAdded(uint256 indexed patientId, string name, uint256 age, string gender);
    event TemperatureAdded(uint256 indexed patientId, uint256 temperature, uint256 timestamp);
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }
    
    modifier patientExists(uint256 _patientId) {
        require(patients[_patientId].exists, "Patient does not exist");
        _;
    }
    
    constructor() {
        owner = msg.sender;
        patientCount = 0;
    }
    
    /**
     * @dev Add a new patient
     * @param _name Patient's name
     * @param _age Patient's age
     * @param _gender Patient's gender
     * @param _medicalDescription Medical description
     */
    function addPatient(
        string memory _name,
        uint256 _age,
        string memory _gender,
        string memory _medicalDescription
    ) public returns (uint256) {
        patientCount++;
        
        patients[patientCount] = Patient({
            id: patientCount,
            name: _name,
            age: _age,
            gender: _gender,
            medicalDescription: _medicalDescription,
            exists: true,
            createdAt: block.timestamp
        });
        
        emit PatientAdded(patientCount, _name, _age, _gender);
        
        return patientCount;
    }
    
    /**
     * @dev Add temperature record for a patient
     * @param _patientId Patient ID
     * @param _temperature Temperature in Celsius * 10 (e.g., 37.5°C = 375)
     * @param _notes Optional notes
     */
    function addTemperature(
        uint256 _patientId,
        uint256 _temperature,
        string memory _notes
    ) public patientExists(_patientId) {
        patientTemperatures[_patientId].push(
            TemperatureRecord({
                temperature: _temperature,
                timestamp: block.timestamp,
                notes: _notes
            })
        );
        
        emit TemperatureAdded(_patientId, _temperature, block.timestamp);
    }
    
    /**
     * @dev Get patient details
     * @param _patientId Patient ID
     */
    function getPatient(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (
            uint256 id,
            string memory name,
            uint256 age,
            string memory gender,
            string memory medicalDescription,
            uint256 createdAt
        ) 
    {
        Patient memory patient = patients[_patientId];
        return (
            patient.id,
            patient.name,
            patient.age,
            patient.gender,
            patient.medicalDescription,
            patient.createdAt
        );
    }
    
    /**
     * @dev Get all temperature records for a patient
     * @param _patientId Patient ID
     */
    function getTemperatureHistory(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (TemperatureRecord[] memory) 
    {
        return patientTemperatures[_patientId];
    }
    
    /**
     * @dev Get total number of temperature records for a patient
     * @param _patientId Patient ID
     */
    function getTemperatureCount(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (uint256) 
    {
        return patientTemperatures[_patientId].length;
    }
    
    /**
     * @dev Get all patients (limited to prevent gas issues)
     */
    function getAllPatients() public view returns (uint256[] memory) {
        uint256[] memory patientIds = new uint256[](patientCount);
        
        for (uint256 i = 1; i <= patientCount; i++) {
            patientIds[i - 1] = i;
        }
        
        return patientIds;
    }
}
