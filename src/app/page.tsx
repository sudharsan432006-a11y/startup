'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import dynamic from 'next/dynamic';

const WatchScene = dynamic(() => import('@/components/WatchScene'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-black" />
});

export default function Home() {
  return (
    <main className="bg-black min-h-screen relative">
      <Navbar />
      <WatchScene />
      <div className="relative z-10">
        <Hero />
      </div>
    </main>
  );
}
