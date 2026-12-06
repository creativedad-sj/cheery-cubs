import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const toys = [
  { id: 'bear', name: 'Bear', emoji: '🧸' },
  { id: 'ball', name: 'Ball', emoji: '⚽' },
  { id: 'duck', name: 'Duck', emoji: '🦆' },
  { id: 'car', name: 'Car', emoji: '🚗' },
  { id: 'balloon', name: 'Balloon', emoji: '🎈' },
  { id: 'blocks', name: 'Blocks', emoji: '🧱' },
  { id: 'puppy', name: 'Puppy', emoji: '🐶' },
  { id: 'plane', name: 'Plane', emoji: '✈️' }
];

function nextRound(previousIndex = -1) {
  let toyIndex = Math.floor(Math.random() * toys.length);
  if (toys.length > 1) {
    while (toyIndex === previousIndex) {
      toyIndex = Math.floor(Math.random() * toys.length);
    }
  }

  return {
    toy: toys[toyIndex],
    hiddenIndex: Math.floor(Math.random() * 3),
    revealedIndex: null
  };
}

export function useBabyFindToy() {
  const speak = useSpeech();
  const [round, setRound] = useState(() => nextRound());

  const blankets = useMemo(
    () =>
      Array.from({ length: 3 }, (_, index) => ({
        id: `blanket-${index}`,
        hasToy: round.hiddenIndex === index,
        revealed: round.revealedIndex === index
      })),
    [round.hiddenIndex, round.revealedIndex]
  );

  const handleBlanketPress = (index) => {
    if (round.revealedIndex === round.hiddenIndex) {
      const currentToyIndex = toys.findIndex((toy) => toy.id === round.toy.id);
      setRound(nextRound(currentToyIndex));
      speak('Hide the toy again.', 'effect');
      return;
    }

    setRound((prev) => ({ ...prev, revealedIndex: index }));

    if (index === round.hiddenIndex) {
      speak(`You found the ${round.toy.name}!`, 'question');
      return;
    }

    speak("Not here. Let's look again.", 'effect');
  };

  return {
    toy: round.toy,
    blankets,
    handleBlanketPress,
    speak
  };
}
