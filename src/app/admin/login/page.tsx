'use client';
import { useState } from 'react';

export default function AdminLoginPage() {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    try {
      // ✅ Matches your curl request
      const res = await fetch('https://agent-backend.solisinsurify.com/website/admin/session', {
        method: 'POST',
        headers: {
          'accept': '*/*',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password: pwd }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        // ✅ Save token for future admin requests
        localStorage.setItem('adminToken', data.token);
        document.cookie = `adminToken=${data.token}; path=/; SameSite=Lax;`;
        // redirect to admin blogs
        window.location.href = '/admin/blogs';
      } else {
        setError(data.message || 'Invalid password');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Try again.');
    }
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
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">
          Login
        </button>
      </form>
    </main>
  );
}
