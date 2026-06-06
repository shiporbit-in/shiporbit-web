import { Button } from "@/components/ui/button";

export default function Home() {
     return (
       <main className="min-h-screen bg-background p-16">
         <p className="text-sm uppercase tracking-wider text-accent">ShipOrbit</p>
         <h1 className="mt-2 font-display text-5xl font-bold text-primary">Transparent shipping</h1>
         <span className="mt-4 inline-block rounded-full bg-status-delivered px-3 py-1 text-xs text-white">Delivered</span>
       </main>
     );
   }