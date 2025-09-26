import FdClarityApp from '@/components/fd-clarity-app';
import { CircleDollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background min-h-screen w-full font-body text-foreground">
      <main className="container mx-auto flex flex-col items-center p-4 py-8 md:p-12">
        <div className="flex items-center gap-3 mb-2">
          <CircleDollarSign className="h-10 w-10 text-primary" />
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
            Divii FD
          </h1>
        </div>
        <p className="text-lg text-muted-foreground mb-10 text-center">
          Your smart fixed deposit calculator and advisor.
        </p>
        <FdClarityApp />
      </main>
    </div>
  );
}
