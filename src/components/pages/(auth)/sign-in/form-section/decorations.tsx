import { Ruler } from 'lucide-react';

export default function Decorations() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute left-6 bottom-6 opacity-10 text-primary">
        <Ruler className="size-14 -rotate-6" strokeWidth={1.25} />
      </div>
    </div>
  );
}


