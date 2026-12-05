import { useMemo, useState } from 'react';
import { useSpeech } from '../useSpeech';

const toys = ['🧸', '⚽', '🦆', '🚗'];

export function useBabyPutInTakeOut() {
  const speak = useSpeech();
  const [inBasketIds, setInBasketIds] = useState([]);

  const items = useMemo(
    () =>
      toys.map((emoji, index) => ({
        id: `toy-${index}`,
        emoji,
        inBasket: inBasketIds.includes(`toy-${index}`)
      })),
    [inBasketIds]
  );

  const handleToyPress = (itemId) => {
    const isInBasket = inBasketIds.includes(itemId);
    setInBasketIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
    speak(isInBasket ? 'Out of the basket.' : 'In the basket.', 'question');
  };

  const resetBasket = () => {
    setInBasketIds([]);
    speak('Take them out and play again.', 'effect');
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
