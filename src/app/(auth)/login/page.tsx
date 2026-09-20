'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { SignInPage, Testimonial } from '@/components/ui/sign-in';

const sampleTestimonials: Testimonial[] = [
  {
    avatarSrc: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop',
    name: 'Rina Susanti',
    handle: '@tokorinajaya • Owner Retail',
    text: 'Fitur AI forecasting & smart inventory NEXORA sangat presisi. Stok barang toko tidak pernah telat restock lagi!',
  },
  {
    avatarSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop',
    name: 'Budi Pratama',
    handle: '@kopinusantara • F&B Founder',
    text: 'Sistem POS dan rekomendasi cashflow-nya membantu kami menghemat biaya purchasing dan menjaga kas tetap aman.',
  },
  {
    avatarSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop',
    name: 'Fauzi Rahman',
    handle: '@fauzifashion • Distributor Grosir',
    text: 'Decision Engine memberi sinyal tepat waktu sebelum risiko stockout terjadi. Pengambilan keputusan bisnis jauh lebih terukur.',
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.success) {
        router.push('/dashboard');
      } else {
        setError(data.error || 'Email atau kata sandi salah. Silakan periksa kembali.');
      }
    } catch {
      setError('Terjadi kesalahan koneksi. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    alert('Google Sign-In akan segera tersedia.');
  };

  const handleResetPassword = () => {
    alert('Silakan hubungi admin sistem NEXORA untuk mereset kata sandi akun Anda.');
  };

  const handleCreateAccount = () => {
    router.push('/register');
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <SignInPage
        heroImageSrc="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1400&auto=format&fit=crop"
        testimonials={sampleTestimonials}
        onSignIn={handleSignIn}
        onGoogleSignIn={handleGoogleSignIn}
        onResetPassword={handleResetPassword}
        onCreateAccount={handleCreateAccount}
        error={error}
        loading={loading}
      />
    </div>
  );
}
