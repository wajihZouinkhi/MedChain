'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, LogIn } from 'lucide-react';

export default function PatientLogin() {
  const router = useRouter();
  const [patientId, setPatientId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Verify patient exists
      const res = await fetch(`/api/patients/${patientId}`);
      const data = await res.json();

      if (data.success) {
        // Store patient ID in session storage
        sessionStorage.setItem('patientId', patientId);
        // Redirect to patient dashboard
        router.push(`/patient/${patientId}`);
      } else {
        setError('Patient ID not found. Please check and try again.');
      }
    } catch (err) {
      setError('Failed to connect. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-primary to-secondary p-3 rounded-xl shadow-lg">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              HealthLedger
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400">Patient Portal</p>
        </div>

        {/* Login Card */}
        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-center flex items-center justify-center gap-2">
              <LogIn className="h-5 w-5 text-primary" />
              Patient Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Patient ID
                </label>
                <input
                  type="number"
                  required
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary outline-none text-lg font-semibold text-center"
                  placeholder="Enter your Patient ID"
                  min="1"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">
                  Your Patient ID was provided by your healthcare provider
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !patientId}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 shadow-lg"
              >
                {loading ? 'Verifying...' : 'Access My Records'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 text-center">
              <a
                href="/"
                className="text-sm text-primary hover:underline"
              >
                Healthcare Provider Login →
              </a>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
          Your medical records are secured on the Ethereum blockchain
        </p>
      </div>
    </div>
  );
}
