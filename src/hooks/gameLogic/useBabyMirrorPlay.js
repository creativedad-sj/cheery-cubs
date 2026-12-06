import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const faces = [
  { id: 'smile', title: 'Smile', emoji: '😊', helper: 'Try a big smile together' },
  { id: 'surprised', title: 'Surprised', emoji: '😮', helper: 'Open your mouth wide' },
  { id: 'sleepy', title: 'Sleepy', emoji: '😴', helper: 'Blink slowly together' },
  { id: 'silly', title: 'Silly', emoji: '😜', helper: 'Make a playful face' },
  { id: 'laughing', title: 'Laughing', emoji: '😄', helper: 'Show a happy, laughing face' },
  { id: 'kiss', title: 'Kissy', emoji: '😗', helper: 'Pucker your lips together' },
  { id: 'eyebrow', title: 'Curious', emoji: '🤨', helper: 'Lift one eyebrow together' },
  { id: 'wink', title: 'Wink', emoji: '😉', helper: 'Close one eye slowly' },
  { id: 'puff', title: 'Cheek puff', emoji: '😮‍💨', helper: 'Fill your cheeks and puff slowly' },
  { id: 'tongue', title: 'Silly tongue', emoji: '😛', helper: 'Stick out your tongue gently' }
];

export function useBabyMirrorPlay() {
  const speak = useSpeech();
  const [faceIndex, setFaceIndex] = useState(() => Math.floor(Math.random() * faces.length));

  const face = useMemo(() => faces[faceIndex % faces.length], [faceIndex]);

  const nextFace = () => {
    let nextIndex = Math.floor(Math.random() * faces.length);
    if (faces.length > 1) {
      while (nextIndex === faceIndex) {
        nextIndex = Math.floor(Math.random() * faces.length);
      }
    }

    speak(`${faces[nextIndex].title} face.`, 'question');
    setFaceIndex(nextIndex);
  };

  return { face, nextFace, speak };
}
