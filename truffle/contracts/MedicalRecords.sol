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
    
    // Message structure
    struct Message {
        uint256 id;
        uint256 patientId;
        address sender;
        string senderName;
        string content;
        uint256 timestamp;
        bool isFromDoctor;
    }
    
    // Prescription structure
    struct Prescription {
        uint256 id;
        string medication;
        string dosage;
        string instructions;
        uint256 timestamp;
        string doctorName;
    }
    
    // Clinical Note structure
    struct ClinicalNote {
        uint256 id;
        string content;
        uint256 timestamp;
        string doctorName;
    }
    
    // Mappings
    mapping(uint256 => Patient) public patients;
    mapping(uint256 => TemperatureRecord[]) public patientTemperatures;
    mapping(uint256 => Message[]) public patientMessages;
    mapping(uint256 => Prescription[]) public patientPrescriptions;
    mapping(uint256 => ClinicalNote[]) public patientNotes;
    
    // State variables
    uint256 public patientCount;
    uint256 public messageCount;
    uint256 public prescriptionCount;
    uint256 public noteCount;
    address public owner;
    
    // Events
    event PatientAdded(uint256 indexed patientId, string name, uint256 age, string gender);
    event TemperatureAdded(uint256 indexed patientId, uint256 temperature, uint256 timestamp);
    event MessageSent(uint256 indexed messageId, uint256 indexed patientId, address sender, bool isFromDoctor, uint256 timestamp);
    event PrescriptionAdded(uint256 indexed prescriptionId, uint256 indexed patientId, string medication, uint256 timestamp);
    event NoteAdded(uint256 indexed noteId, uint256 indexed patientId, uint256 timestamp);
    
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
        messageCount = 0;
        prescriptionCount = 0;
        noteCount = 0;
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
    
    /**
     * @dev Send a message to a patient
     * @param _patientId Patient ID
     * @param _content Message content
     * @param _senderName Name of the sender
     * @param _isFromDoctor True if message is from doctor, false if from patient
     */
    function sendMessage(
        uint256 _patientId,
        string memory _content,
        string memory _senderName,
        bool _isFromDoctor
    ) public patientExists(_patientId) returns (uint256) {
        messageCount++;
        
        patientMessages[_patientId].push(
            Message({
                id: messageCount,
                patientId: _patientId,
                sender: msg.sender,
                senderName: _senderName,
                content: _content,
                timestamp: block.timestamp,
                isFromDoctor: _isFromDoctor
            })
        );
        
        emit MessageSent(messageCount, _patientId, msg.sender, _isFromDoctor, block.timestamp);
        
        return messageCount;
    }
    
    /**
     * @dev Get all messages for a patient
     * @param _patientId Patient ID
     */
    function getMessages(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (Message[] memory) 
    {
        return patientMessages[_patientId];
    }
    
    /**
     * @dev Add a prescription for a patient
     * @param _patientId Patient ID
     * @param _medication Medication name
     * @param _dosage Dosage instructions
     * @param _instructions Additional instructions
     * @param _doctorName Doctor's name
     */
    function addPrescription(
        uint256 _patientId,
        string memory _medication,
        string memory _dosage,
        string memory _instructions,
        string memory _doctorName
    ) public patientExists(_patientId) returns (uint256) {
        prescriptionCount++;
        
        patientPrescriptions[_patientId].push(
            Prescription({
                id: prescriptionCount,
                medication: _medication,
                dosage: _dosage,
                instructions: _instructions,
                timestamp: block.timestamp,
                doctorName: _doctorName
            })
        );
        
        emit PrescriptionAdded(prescriptionCount, _patientId, _medication, block.timestamp);
        
        return prescriptionCount;
    }
    
    /**
     * @dev Get all prescriptions for a patient
     * @param _patientId Patient ID
     */
    function getPrescriptions(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (Prescription[] memory) 
    {
        return patientPrescriptions[_patientId];
    }
    
    /**
     * @dev Add a clinical note for a patient
     * @param _patientId Patient ID
     * @param _content Note content
     * @param _doctorName Doctor's name
     */
    function addClinicalNote(
        uint256 _patientId,
        string memory _content,
        string memory _doctorName
    ) public patientExists(_patientId) returns (uint256) {
        noteCount++;
        
        patientNotes[_patientId].push(
            ClinicalNote({
                id: noteCount,
                content: _content,
                timestamp: block.timestamp,
                doctorName: _doctorName
            })
        );
        
        emit NoteAdded(noteCount, _patientId, block.timestamp);
        
        return noteCount;
    }
    
    /**
     * @dev Get all clinical notes for a patient
     * @param _patientId Patient ID
     */
    function getClinicalNotes(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (ClinicalNote[] memory) 
    {
        return patientNotes[_patientId];
    }
    
    /**
     * @dev Get message count for a patient
     * @param _patientId Patient ID
     */
    function getMessageCount(uint256 _patientId) 
        public 
        view 
        patientExists(_patientId) 
        returns (uint256) 
    {
        return patientMessages[_patientId].length;
    }
}
