import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const steps = [
  { id: 'pat', label: 'Pat-a-cake', helper: 'Tap to clap together' },
  { id: 'roll', label: 'Roll it', helper: 'Tap to roll the pretend cake' },
  { id: 'mark', label: 'Mark it', helper: 'Tap to mark it with a letter' },
  { id: 'bake', label: 'Bake it', helper: 'Tap to bake it for baby' },
  { id: 'sprinkle', label: 'Sprinkle', helper: 'Tap to add tiny sprinkles' },
  { id: 'taste', label: 'Taste it', helper: 'Tap and pretend to share a bite' },
  { id: 'share', label: 'Share it', helper: 'Tap to share it together' },
  { id: 'celebrate', label: 'Celebrate', helper: 'Tap and cheer for baby' }
];

export function useBabyPatACake() {
  const speak = useSpeech();
  const [stepIndex, setStepIndex] = useState(() => Math.floor(Math.random() * steps.length));
  const [sparkleCount, setSparkleCount] = useState(0);

  const step = useMemo(() => steps[stepIndex], [stepIndex]);

  const handleTap = () => {
    let nextIndex = Math.floor(Math.random() * steps.length);
    if (steps.length > 1) {
      while (nextIndex === stepIndex) {
        nextIndex = Math.floor(Math.random() * steps.length);
      }
    }

    speak(step.label, 'question');
    setSparkleCount((prev) => prev + 1);
    setStepIndex(nextIndex);
  };

  return { step, sparkleCount, handleTap, speak };
}
