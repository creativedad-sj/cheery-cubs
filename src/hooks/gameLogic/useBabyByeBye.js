import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const friends = [
  { id: 'grandma', name: 'Grandma', emoji: '👵' },
  { id: 'dog', name: 'Doggie', emoji: '🐶' },
  { id: 'duck', name: 'Duck', emoji: '🦆' },
  { id: 'moon', name: 'Moon', emoji: '🌙' },
  { id: 'grandpa', name: 'Grandpa', emoji: '👴' },
  { id: 'cat', name: 'Kitty', emoji: '🐱' },
  { id: 'rabbit', name: 'Rabbit', emoji: '🐰' },
  { id: 'teddy', name: 'Teddy', emoji: '🧸' },
  { id: 'bird', name: 'Bird', emoji: '🐦' },
  { id: 'fish', name: 'Fish', emoji: '🐟' }
];

export function useBabyByeBye() {
  const speak = useSpeech();
  const [friendIndex, setFriendIndex] = useState(() => Math.floor(Math.random() * friends.length));
  const [waveCount, setWaveCount] = useState(0);

  const friend = useMemo(() => friends[friendIndex % friends.length], [friendIndex]);

  const handleWave = () => {
    let nextIndex = Math.floor(Math.random() * friends.length);
    if (friends.length > 1) {
      while (nextIndex === friendIndex) {
        nextIndex = Math.floor(Math.random() * friends.length);
      }
    }

    setWaveCount((prev) => prev + 1);
    speak(`Bye-bye, ${friend.name}!`, 'question');
    setFriendIndex(nextIndex);
  };

  return { friend, waveCount, handleWave, speak };
}
