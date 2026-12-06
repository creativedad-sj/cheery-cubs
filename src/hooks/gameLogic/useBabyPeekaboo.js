import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const friends = [
  { id: 'bunny', name: 'Bunny', emoji: '🐰' },
  { id: 'bear', name: 'Bear', emoji: '🧸' },
  { id: 'cat', name: 'Kitty', emoji: '🐱' },
  { id: 'duck', name: 'Duck', emoji: '🦆' },
  { id: 'dog', name: 'Dog', emoji: '🐶' },
  { id: 'monkey', name: 'Monkey', emoji: '🐵' },
  { id: 'frog', name: 'Frog', emoji: '🐸' },
  { id: 'turtle', name: 'Turtle', emoji: '🐢' },
  { id: 'lion', name: 'Lion', emoji: '🦁' },
  { id: 'penguin', name: 'Penguin', emoji: '🐧' }
];

export function useBabyPeekaboo() {
  const speak = useSpeech();
  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * friends.length));
  const [isHidden, setIsHidden] = useState(true);

  const friend = useMemo(() => friends[currentIndex % friends.length], [currentIndex]);

  const handlePeek = () => {
    if (isHidden) {
      setIsHidden(false);
      speak(`Peekaboo! It's ${friend.name}.`, 'question');
      return;
    }

    let nextIndex = Math.floor(Math.random() * friends.length);
    if (friends.length > 1) {
      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * friends.length);
      }
    }

    setCurrentIndex(nextIndex);
    setIsHidden(true);
    speak('Who is hiding?', 'effect');
  };

  return { friend, isHidden, handlePeek, speak };
}
