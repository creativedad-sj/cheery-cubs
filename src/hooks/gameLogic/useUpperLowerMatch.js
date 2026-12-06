import { useCallback, useEffect, useRef, useState } from 'react';
import { useGameProgress } from '../../contexts/GameProgressContext';
import { useStickers } from '../../contexts/StickerContext';
import { correctPhrases, getRandomPhrase, shuffle, wrongPhrases } from '../../utils/constants';
import { useSpeech } from '../useSpeech';
import { useVibration } from '../useVibration';

const letterPairs = [
  { upper: 'A', lower: 'a' },
  { upper: 'B', lower: 'b' },
  { upper: 'C', lower: 'c' },
  { upper: 'D', lower: 'd' },
  { upper: 'E', lower: 'e' },
  { upper: 'F', lower: 'f' },
  { upper: 'G', lower: 'g' },
  { upper: 'H', lower: 'h' },
  { upper: 'I', lower: 'i' },
  { upper: 'J', lower: 'j' },
  { upper: 'K', lower: 'k' },
  { upper: 'L', lower: 'l' },
  { upper: 'M', lower: 'm' },
  { upper: 'N', lower: 'n' },
  { upper: 'O', lower: 'o' },
  { upper: 'P', lower: 'p' },
  { upper: 'R', lower: 'r' },
  { upper: 'S', lower: 's' },
  { upper: 'T', lower: 't' },
  { upper: 'U', lower: 'u' },
  { upper: 'V', lower: 'v' },
  { upper: 'W', lower: 'w' },
  { upper: 'X', lower: 'x' },
  { upper: 'Y', lower: 'y' },
  { upper: 'Z', lower: 'z' }
];

const optionCounts = { 1: 3, 2: 4, 3: 4 };

function buildRound(difficulty, previousUpper) {
  let pair = letterPairs[Math.floor(Math.random() * letterPairs.length)];
  let attempts = 0;

  while (attempts < 6 && pair.upper === previousUpper) {
    pair = letterPairs[Math.floor(Math.random() * letterPairs.length)];
    attempts += 1;
  }

  const showUpper = Math.random() > 0.5;
  const target = showUpper ? pair.upper : pair.lower;
  const answer = showUpper ? pair.lower : pair.upper;
  const distractors = shuffle(
    letterPairs
      .filter((entry) => entry.upper !== pair.upper)
      .map((entry) => (showUpper ? entry.lower : entry.upper))
  ).slice(0, (optionCounts[difficulty] || optionCounts[1]) - 1);

  return {
    target,
    answer,
    prompt: showUpper ? 'lowercase' : 'uppercase',
    pairUpper: pair.upper,
    options: shuffle([answer, ...distractors])
  };
}

export function useUpperLowerMatch() {
  const { recordAttempt, getDifficulty, getProjectedStats } = useGameProgress();
  const { checkAndAwardStickers } = useStickers();
  const speak = useSpeech();
  const vibrate = useVibration();
  const [round, setRound] = useState(() => buildRound(1, ''));
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState({ show: false, type: '', message: '' });
  const [showConfetti, setShowConfetti] = useState(false);
  const timeoutRef = useRef(null);
  const previousPairRef = useRef(null);
  const difficulty = getDifficulty('upper-lower-match');

  const clearTimer = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const nextRound = useCallback(() => {
    clearTimer();
    const next = buildRound(difficulty, previousPairRef.current);
    previousPairRef.current = next.pairUpper;
    setRound(next);
    setFeedback({ show: false, type: '', message: '' });
    setShowConfetti(false);
    speak(`Find the ${next.prompt} match for ${next.target}.`, 'question');
  }, [clearTimer, difficulty, speak]);

  useEffect(() => {
    nextRound();
  }, [nextRound]);

  const handleOptionPress = useCallback(async (value) => {
    if (value === round.answer) {
      const phrase = getRandomPhrase(correctPhrases);
      const nextStats = getProjectedStats('upper-lower-match', true);

      setScore((prev) => prev + 1);
      setShowConfetti(true);
      setFeedback({ show: true, type: 'success', message: phrase });
      recordAttempt('upper-lower-match', true);
      speak(`${round.target} matches ${value}. ${phrase}`, 'effect');

      clearTimer();
      timeoutRef.current = setTimeout(() => {
        checkAndAwardStickers(nextStats);
        nextRound();
      }, 1400);
      return;
    }

    const phrase = getRandomPhrase(wrongPhrases);
    setFeedback({ show: true, type: 'error', message: phrase });
    recordAttempt('upper-lower-match', false);
    speak(phrase, 'effect');
    await vibrate();

    clearTimer();
    timeoutRef.current = setTimeout(() => {
      setFeedback({ show: false, type: '', message: '' });
    }, 900);
  }, [checkAndAwardStickers, clearTimer, getProjectedStats, nextRound, recordAttempt, round.answer, round.target, speak, vibrate]);

  return {
    round,
    score,
    feedback,
    showConfetti,
    handleOptionPress,
    speak
  };
}
