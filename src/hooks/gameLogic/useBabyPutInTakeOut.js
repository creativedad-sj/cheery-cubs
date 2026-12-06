import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const toySets = [
  ['🧸', '⚽', '🦆', '🚗'],
  ['🎈', '🧱', '🐶', '✈️'],
  ['🐰', '🪁', '🐸', '🚂'],
  ['🐢', '⭐', '🦁', '🛶'],
  ['🍎', '🍌', '🍓', '🥕'],
  ['🎵', '🎨', '📚', '🧩']
];

export function useBabyPutInTakeOut() {
  const speak = useSpeech();
  const [setIndex, setSetIndex] = useState(() => Math.floor(Math.random() * toySets.length));
  const toys = toySets[setIndex];
  const [inBasketIds, setInBasketIds] = useState([]);

  const items = useMemo(
    () =>
      toys.map((emoji, index) => ({
        id: `toy-${setIndex}-${index}`,
        emoji,
        inBasket: inBasketIds.includes(`toy-${setIndex}-${index}`)
      })),
    [inBasketIds, setIndex, toys]
  );

  const handleToyPress = (itemId) => {
    const isInBasket = inBasketIds.includes(itemId);
    setInBasketIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
    speak(isInBasket ? 'Out of the basket.' : 'In the basket.', 'question');
  };

  const resetBasket = () => {
    let nextSetIndex = Math.floor(Math.random() * toySets.length);
    if (toySets.length > 1) {
      while (nextSetIndex === setIndex) {
        nextSetIndex = Math.floor(Math.random() * toySets.length);
      }
    }

    setSetIndex(nextSetIndex);
    setInBasketIds([]);
    speak('New toys! Take them out and play again.', 'effect');
  };

  return {
    items,
    basketCount: inBasketIds.length,
    allInBasket: inBasketIds.length === toys.length,
    handleToyPress,
    resetBasket,
    speak
  };
}
