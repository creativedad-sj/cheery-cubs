import React from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { CelebrationCard } from '../common/CelebrationCard';
import { FeedbackBanner } from '../common/FeedbackBanner';
import { GameHeader } from '../common/GameHeader';
import { Screen } from '../common/Screen';
import { palette } from '../../theme/palette';
import { useMemory } from '../../hooks/gameLogic/useMemory';

export function MemoryGameScreen({ navigation }) {
  const { cards, moves, matchedPairs, totalPairs, showConfetti, feedback, handleCardClick, previewPhase } = useMemory();
  const { width } = useWindowDimensions();
  const compactBoard = cards.length > 8 || width < 390;
  const extraCompactBoard = cards.length > 10 || width < 360;
  const tablet = width >= 768;
  const cardColumns = cards.length <= 6 ? 3 : cards.length <= 8 ? 4 : width >= 768 ? 4 : 4;

  return (
    <Screen>
      <GameHeader
        title="Memory"
        score={matchedPairs}
        onBack={() => navigation.navigate('Home')}
        onSettings={() => navigation.navigate('Settings')}
      />

      <FeedbackBanner feedback={feedback} />
      <CelebrationCard visible={showConfetti} />

      <View style={styles.tipPill}>
        <Text style={styles.tipText}>{previewPhase ? 'Look closely and remember the cards' : 'Tap two cards to make a match'}</Text>
      </View>

      <View style={[styles.statsBar, compactBoard && styles.statsBarCompact]}>
        <Text style={[styles.statsText, compactBoard && styles.statsTextCompact]}>Moves: {moves}</Text>
        <Text style={[styles.statsText, compactBoard && styles.statsTextCompact]}>Pairs: {matchedPairs}/{totalPairs}</Text>
      </View>

      <View
        style={[
          styles.grid,
          compactBoard && styles.gridCompact,
          tablet && styles.gridTablet
        ]}
      >
        {cards.map((card, index) => {
          const cardVisible = card.faceUp || card.matched;
          return (
            <Pressable
              key={card.id}
              onPress={() => handleCardClick(index)}
              disabled={previewPhase || card.faceUp || card.matched}
              accessibilityRole="button"
              accessibilityState={{ disabled: previewPhase || card.faceUp || card.matched, selected: card.matched }}
              accessibilityLabel={cardVisible ? card.matched ? `${card.name}, matched` : `${card.name}, face up` : `Hidden card ${index + 1}`}
              style={({ pressed }) => [
                styles.card,
                { width: tablet ? `${100 / cardColumns - 1}%` : `${100 / cardColumns - 2}%` },
                compactBoard && styles.cardCompact,
                extraCompactBoard && styles.cardExtraCompact,
                cardVisible && styles.faceUpCard,
                card.matched && styles.matchedCard,
                previewPhase && styles.previewCard,
                pressed && styles.pressed
              ]}
            >
              <Text
                style={[
                  styles.cardText,
                  compactBoard && styles.cardTextCompact,
                  extraCompactBoard && styles.cardTextExtraCompact,
                  cardVisible ? styles.cardTextVisible : styles.cardTextHidden
                ]}
              >
                {cardVisible ? card.emoji : '?'}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tipPill: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 10
  },
  tipText: {
    fontSize: 14,
    fontWeight: '700',
    color: palette.textSecondary
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    backgroundColor: 'rgba(255,255,255,0.86)',
    borderRadius: 24,
    paddingVertical: 12,
    marginBottom: 14
  },
  statsBarCompact: {
    gap: 14,
    paddingVertical: 10,
    marginBottom: 10
  },
  statsText: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.textSecondary
  },
  statsTextCompact: {
    fontSize: 14
  },
  grid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    alignContent: 'flex-start'
  },
  gridCompact: {
    gap: 8
  },
  gridTablet: {
    maxWidth: 720,
    alignSelf: 'center',
    width: '100%'
  },
  card: {
    aspectRatio: 1,
    maxWidth: 150,
    maxHeight: 150,
    borderRadius: 24,
    backgroundColor: palette.purple,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2
  },
  cardCompact: {
    borderRadius: 20
  },
  cardExtraCompact: {
    borderRadius: 18
  },
  faceUpCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FCA5A5'
  },
  matchedCard: {
    backgroundColor: '#DCFCE7',
    borderColor: '#4ADE80'
  },
  previewCard: {
    borderWidth: 3,
    borderColor: palette.accent
  },
  cardText: {
    fontSize: 34
  },
  cardTextCompact: {
    fontSize: 28
  },
  cardTextExtraCompact: {
    fontSize: 24
  },
  cardTextVisible: {
    color: palette.textPrimary
  },
  cardTextHidden: {
    color: '#FFFFFF'
  },
  pressed: {
    transform: [{ scale: 0.96 }]
  }
});
