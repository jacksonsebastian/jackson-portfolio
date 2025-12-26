import { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 800; // 800ms total
    const interval = 20; // Update every 20ms
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const newProgress = Math.min(Math.round((current / steps) * 100), 100);
      setProgress(newProgress);
      
      if (current >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 200);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center transition-opacity duration-300"
      style={{ opacity: progress === 100 ? 0 : 1, pointerEvents: progress === 100 ? 'none' : 'auto' }}
    >
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      
      <div className="relative z-10 text-center">
        <div className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
          Jackson <span className="gradient-text">Sebastian</span>
        </div>

        <div className="flex items-center gap-4 justify-center">
          <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent origin-left transition-transform duration-100"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="font-mono text-sm text-muted-foreground">
            <span className="text-primary font-bold">{progress}</span>%
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
