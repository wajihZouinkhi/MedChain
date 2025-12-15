'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Thermometer, 
  Activity,
  Plus, 
  Search, 
  Calendar, 
  UserPlus, 
  ChevronRight,
  Stethoscope,
  RefreshCw
} from 'lucide-react';
import { Patient, TemperatureRecord } from '@/lib/types';

export default function MedicalDashboard() {
  // State
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [temperatures, setTemperatures] = useState<TemperatureRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingTemps, setLoadingTemps] = useState(false);
  const [view, setView] = useState<'list' | 'add-patient'>('list');

  // Form States
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: 'Male',
    medicalDescription: ''
  });
  const [newTemp, setNewTemp] = useState({
    temperature: '',
    notes: ''
  });

  // Fetch Patients on Load
  useEffect(() => {
    fetchPatients();
  }, []);

  // Fetch Temperatures when patient is selected
  useEffect(() => {
    if (selectedPatient) {
      fetchTemperatures(selectedPatient.id);
    }
  }, [selectedPatient]);

  // API Calls
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/patients');
      const data = await res.json();
      if (data.success) {
        setPatients(data.patients);
      }
    } catch (error) {
      console.error('Failed to fetch patients', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTemperatures = async (patientId: string) => {
    setLoadingTemps(true);
    try {
      const res = await fetch(`/api/patients/${patientId}/temperature`);
      const data = await res.json();
      if (data.success) {
        setTemperatures(data.temperatures);
      }
    } catch (error) {
      console.error('Failed to fetch temperatures', error);
    } finally {
      setLoadingTemps(false);
    }
  };

  const handleAddPatient = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPatient)
      });
      const data = await res.json();
      if (data.success) {
        await fetchPatients();
        setView('list');
        setNewPatient({ name: '', age: '', gender: 'Male', medicalDescription: '' });
      }
    } catch (error) {
      console.error('Failed to add patient', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTemperature = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    setLoadingTemps(true);
    try {
      const res = await fetch(`/api/patients/${selectedPatient.id}/temperature`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTemp)
      });
      const data = await res.json();
      if (data.success) {
        // Add the new temperature immediately to the UI
        const newTempRecord: TemperatureRecord = {
          temperature: newTemp.temperature,
          notes: newTemp.notes,
          timestamp: Date.now()
        };
        setTemperatures([...temperatures, newTempRecord]);
        setNewTemp({ temperature: '', notes: '' });
        
        // Refresh from blockchain after a short delay to ensure consistency
        setTimeout(() => {
          fetchTemperatures(selectedPatient.id);
        }, 1000);
      }
    } catch (error) {
      console.error('Failed to add temperature', error);
    } finally {
      setLoadingTemps(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                HealthLedger
              </h1>
              <p className="text-xs text-slate-500">Doctor Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/patient"
              className="text-sm text-primary hover:underline"
            >
              Patient Portal →
            </a>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="hidden sm:inline">Connected to Ethereum</span>
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar: Patient List */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Patients
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={fetchPatients}
                  className="p-2 bg-slate-50 text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
                  title="Refresh List"
                >
                  <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  onClick={() => { setView('add-patient'); setSelectedPatient(null); }}
                  className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Search Bar (Visual only for now) */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search patients..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            {/* Patient List */}
            <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
              {loading && patients.length === 0 ? (
                <div className="text-center py-8 text-slate-500">Loading blockchain data...</div>
              ) : patients.length === 0 ? (
                <div className="text-center py-8 text-slate-500">No patients found.</div>
              ) : (
                patients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => { setSelectedPatient(patient); setView('list'); }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                      selectedPatient?.id === patient.id
                        ? 'border-primary bg-primary/10 dark:bg-primary/20 ring-1 ring-primary'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary/30'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-slate-100">{patient.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {patient.gender}, {patient.age} years
                        </p>
                      </div>
                      <ChevronRight className={`h-5 w-5 text-slate-400 transition-transform ${
                        selectedPatient?.id === patient.id ? 'rotate-90 text-primary' : ''
                      }`} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Content: Details or Add Form */}
          <div className="lg:col-span-8">
            {view === 'add-patient' ? (
              <Card className="border-none shadow-lg bg-white dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <UserPlus className="h-6 w-6 text-primary" />
                    Register New Patient
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddPatient} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                        <input
                          required
                          type="text"
                          value={newPatient.name}
                          onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                          className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="e.g. Mark Gray"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Age</label>
                        <input
                          required
                          type="number"
                          value={newPatient.age}
                          onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                          className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
                          placeholder="e.g. 45"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Gender</label>
                        <select
                          value={newPatient.gender}
                          onChange={(e) => setNewPatient({...newPatient, gender: e.target.value})}
                          className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Medical Description</label>
                        <textarea
                          value={newPatient.medicalDescription}
                          onChange={(e) => setNewPatient({...newPatient, medicalDescription: e.target.value})}
                          className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 outline-none h-32"
                          placeholder="Brief medical history..."
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setView('list')}
                        className="px-6 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        {loading ? 'Processing...' : 'Register Patient'}
                        {!loading && <ChevronRight className="h-4 w-4" />}
                      </button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            ) : selectedPatient ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Patient Info Card */}
                <Card className="border-none shadow-md bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl font-bold">
                          {selectedPatient.name.charAt(0)}
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{selectedPatient.name}</h2>
                          <div className="flex items-center gap-3 text-slate-500 mt-1">
                            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {selectedPatient.gender}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            <span>{selectedPatient.age} years old</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Patient ID</div>
                        <div className="font-mono text-slate-600 dark:text-slate-300">#{selectedPatient.id}</div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 rounded-lg bg-slate-100 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800">
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
                        <Stethoscope className="h-4 w-4 text-blue-500" />
                        Medical Description
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                        {selectedPatient.medicalDescription || "No description provided."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Add Temperature Form */}
                  <Card className="border-none shadow-md">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Thermometer className="h-5 w-5 text-red-500" />
                        Add Temperature
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleAddTemperature} className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Temperature (°C)</label>
                          <div className="relative mt-1">
                            <input
                              required
                              type="number"
                              step="0.1"
                              value={newTemp.temperature}
                              onChange={(e) => setNewTemp({...newTemp, temperature: e.target.value})}
                              className="w-full pl-4 pr-12 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-red-500 outline-none text-lg font-semibold"
                              placeholder="37.5"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">°C</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Notes (Optional)</label>
                          <input
                            type="text"
                            value={newTemp.notes}
                            onChange={(e) => setNewTemp({...newTemp, notes: e.target.value})}
                            className="w-full mt-1 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-red-500 outline-none"
                            placeholder="e.g. Morning check"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={loadingTemps}
                          className="w-full py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors font-medium shadow-lg shadow-red-500/20 disabled:opacity-50"
                        >
                          {loadingTemps ? 'Recording...' : 'Record Temperature'}
                        </button>
                      </form>
                    </CardContent>
                  </Card>

                  {/* Temperature History */}
                  <Card className="border-none shadow-md md:row-span-2">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-blue-500" />
                        History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {loadingTemps && temperatures.length === 0 ? (
                          <div className="text-center py-4 text-slate-500">Loading history...</div>
                        ) : temperatures.length === 0 ? (
                          <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-lg">
                            <Thermometer className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                            <p className="text-slate-500">No records found</p>
                          </div>
                        ) : (
                          temperatures.slice().reverse().map((temp, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                              <div className="flex items-center gap-3">
                                <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${
                                  parseFloat(temp.temperature) > 37.5 
                                    ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' 
                                    : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                                }`}>
                                  {temp.temperature}
                                </div>
                                <div>
                                  <div className="text-xs text-slate-400">
                                    {new Date(temp.timestamp).toLocaleDateString()}
                                  </div>
                                  <div className="text-xs text-slate-400">
                                    {new Date(temp.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                  </div>
                                </div>
                              </div>
                              {temp.notes && (
                                <div className="text-sm text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">
                                  {temp.notes}
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              // Empty State
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <Users className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Select a Patient</h3>
                <p className="text-slate-500 max-w-sm">
                  Select a patient from the list to view their medical details and temperature history, or register a new patient.
                </p>
                <button
                  onClick={() => setView('add-patient')}
                  className="mt-8 px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Register New Patient
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
