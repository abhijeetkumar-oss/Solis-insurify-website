'use client';

import { useState } from 'react';

export default function AdminLoginPage() {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/session', {
      method: 'POST',
      body: JSON.stringify({ password: pwd }),
    });
    if (res.ok) window.location.href = '/admin/blogs';
    else setError('Invalid password');
  }

  return (
    <main className="max-w-sm mx-auto mt-20">
      <h1 className="text-xl font-semibold mb-4 text-gray-700">Admin Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Password"
          className="border p-2 w-full text-gray-600"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="bg-black text-white px-4 py-2 rounded">Login</button>
      </form>
    </main>
  );
}
