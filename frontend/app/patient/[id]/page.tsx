'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Activity,
  User,
  Thermometer,
  MessageSquare,
  FileText,
  Pill,
  LogOut,
  Send,
  Calendar,
} from 'lucide-react';
import { Patient, TemperatureRecord } from '@/lib/types';

interface Message {
  id: string;
  senderName: string;
  content: string;
  timestamp: string;
  isFromDoctor: boolean;
}

interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  instructions: string;
  timestamp: string;
  doctorName: string;
}

interface ClinicalNote {
  id: string;
  content: string;
  timestamp: string;
  doctorName: string;
}

export default function PatientDashboard({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [temperatures, setTemperatures] = useState<TemperatureRecord[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [notes, setNotes] = useState<ClinicalNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'messages' | 'prescriptions'>('overview');
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchPatientData();
  }, [resolvedParams.id]);

  const fetchPatientData = async () => {
    setLoading(true);
    try {
      // Fetch patient info
      const patientRes = await fetch(`/api/patients/${resolvedParams.id}`);
      const patientData = await patientRes.json();
      if (patientData.success) {
        setPatient(patientData.patient);
      }

      // Fetch temperatures
      const tempRes = await fetch(`/api/patients/${resolvedParams.id}/temperature`);
      const tempData = await tempRes.json();
      if (tempData.success) {
        setTemperatures(tempData.temperatures);
      }

      // Fetch messages
      try {
        const msgRes = await fetch(`/api/patients/${resolvedParams.id}/messages`);
        if (msgRes.ok) {
          const msgData = await msgRes.json();
          if (msgData.success) {
            setMessages(msgData.messages);
          }
        }
      } catch (err) {
        console.log('Messages not available yet - contract may need redeployment');
      }

      // Fetch prescriptions
      try {
        const prescRes = await fetch(`/api/patients/${resolvedParams.id}/prescriptions`);
        if (prescRes.ok) {
          const prescData = await prescRes.json();
          if (prescData.success) {
            setPrescriptions(prescData.prescriptions);
          }
        }
      } catch (err) {
        console.log('Prescriptions not available yet - contract may need redeployment');
      }

      // Fetch notes
      try {
        const notesRes = await fetch(`/api/patients/${resolvedParams.id}/notes`);
        if (notesRes.ok) {
          const notesData = await notesRes.json();
          if (notesData.success) {
            setNotes(notesData.notes);
          }
        }
      } catch (err) {
        console.log('Notes not available yet - contract may need redeployment');
      }
    } catch (error) {
      console.error('Failed to fetch patient data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !patient) return;

    setSending(true);
    try {
      const res = await fetch(`/api/patients/${resolvedParams.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newMessage,
          senderName: patient.name,
          isFromDoctor: false,
        }),
      });

      if (res.ok) {
        setNewMessage('');
        fetchPatientData(); // Refresh messages
      }
    } catch (error) {
      console.error('Failed to send message', error);
    } finally {
      setSending(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('patientId');
    router.push('/patient');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading your medical records...</p>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-red-600 mb-4">Patient not found</p>
            <button
              onClick={() => router.push('/patient')}
              className="px-4 py-2 bg-primary text-white rounded-lg"
            >
              Back to Login
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                HealthLedger
              </h1>
              <p className="text-xs text-slate-500">Patient Portal</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Patient Info Card */}
        <Card className="mb-6 border-none shadow-md bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                {patient.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{patient.name}</h2>
                <div className="flex items-center gap-3 text-slate-500 mt-1">
                  <span>{patient.gender}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span>{patient.age} years old</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="text-xs">Patient ID: #{patient.id}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Verified on Blockchain
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: User },
            { id: 'vitals', label: 'Vitals', icon: Thermometer },
            { id: 'messages', label: 'Messages', icon: MessageSquare, badge: messages.length },
            { id: 'prescriptions', label: 'Prescriptions', icon: Pill, badge: prescriptions.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-accent text-white text-xs rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 dark:text-slate-400">
                  {patient.medicalDescription || 'No medical description available.'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Clinical Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {notes.length === 0 ? (
                  <p className="text-slate-500 text-sm">No clinical notes yet.</p>
                ) : (
                  <div className="space-y-3">
                    {notes.slice(-3).reverse().map((note) => (
                      <div key={note.id} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                        <p className="text-sm text-slate-700 dark:text-slate-300">{note.content}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                          <span>{note.doctorName}</span>
                          <span>•</span>
                          <span>{new Date(note.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'vitals' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-red-500" />
                Temperature History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {temperatures.length === 0 ? (
                <p className="text-slate-500 text-center py-8">No temperature records yet.</p>
              ) : (
                <div className="space-y-3">
                  {temperatures.slice().reverse().map((temp, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${
                            parseFloat(temp.temperature) > 37.5
                              ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                              : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                          }`}
                        >
                          {temp.temperature}°
                        </div>
                        <div>
                          <div className="font-medium">{new Date(temp.timestamp).toLocaleDateString()}</div>
                          <div className="text-sm text-slate-500">
                            {new Date(temp.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                      {temp.notes && (
                        <div className="text-sm text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 px-3 py-1 rounded">
                          {temp.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {activeTab === 'messages' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Conversation with Doctor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-[500px] overflow-y-auto mb-4">
                  {messages.length === 0 ? (
                    <p className="text-slate-500 text-center py-8">No messages yet. Start a conversation!</p>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.isFromDoctor ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            msg.isFromDoctor
                              ? 'bg-slate-100 dark:bg-slate-800'
                              : 'bg-primary text-white'
                          }`}
                        >
                          <div className="font-medium text-sm mb-1">{msg.senderName}</div>
                          <p className="text-sm">{msg.content}</p>
                          <div className={`text-xs mt-1 ${msg.isFromDoctor ? 'text-slate-500' : 'text-white/70'}`}>
                            {new Date(msg.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !newMessage.trim()}
                    className="px-4 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  {temperatures.length > 0 && (
                    <div className="flex items-start gap-2">
                      <Thermometer className="h-4 w-4 text-red-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Temperature recorded</p>
                        <p className="text-xs text-slate-500">
                          {new Date(temperatures[temperatures.length - 1].timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}
                  {messages.length > 0 && (
                    <div className="flex items-start gap-2">
                      <MessageSquare className="h-4 w-4 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">New message</p>
                        <p className="text-xs text-slate-500">
                          {new Date(messages[messages.length - 1].timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}
                  {prescriptions.length > 0 && (
                    <div className="flex items-start gap-2">
                      <Pill className="h-4 w-4 text-secondary mt-0.5" />
                      <div>
                        <p className="font-medium">Prescription added</p>
                        <p className="text-xs text-slate-500">
                          {new Date(prescriptions[prescriptions.length - 1].timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-secondary" />
                My Prescriptions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {prescriptions.length === 0 ? (
                <p className="text-slate-500 text-center py-8">No prescriptions yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {prescriptions.slice().reverse().map((presc) => (
                    <div key={presc.id} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-lg text-primary">{presc.medication}</h3>
                        <Pill className="h-5 w-5 text-secondary" />
                      </div>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium text-slate-700 dark:text-slate-300">Dosage:</span>
                          <span className="ml-2 text-slate-600 dark:text-slate-400">{presc.dosage}</span>
                        </div>
                        <div>
                          <span className="font-medium text-slate-700 dark:text-slate-300">Instructions:</span>
                          <p className="mt-1 text-slate-600 dark:text-slate-400">{presc.instructions}</p>
                        </div>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
                          <span>Prescribed by {presc.doctorName}</span>
                          <span>{new Date(presc.timestamp).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
