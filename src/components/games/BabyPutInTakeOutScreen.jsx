import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BabyGameShell } from '../common/BabyGameShell';
import { useBabyPutInTakeOut } from '../../hooks/gameLogic/useBabyPutInTakeOut';
import { palette } from '../../theme/palette';

export function BabyPutInTakeOutScreen({ navigation }) {
  const { items, basketCount, allInBasket, handleToyPress, resetBasket, speak } = useBabyPutInTakeOut();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <BabyGameShell
      title="Put In, Take Out"
      navigation={navigation}
      eyebrow="CDC-inspired co-play"
      promptTitle="Fill the basket together"
      promptBody="Tap toys to put them in the basket, then take them back out and do it again."
      onSpeak={() => speak('Put the toy in the basket.', 'question')}
      stageColors={['#FEFCE8', '#FEF3C7']}
    >
      <View style={[styles.stageCenter, isTablet && styles.stageCenterTablet]}>
        <View style={styles.basketCard}>
          <Text style={styles.basketEmoji}>🧺</Text>
          <View>
            <Text style={styles.basketLabel}>Basket</Text>
            <Text style={styles.basketText}>{basketCount} in the basket</Text>
          </View>
        </View>

        <View style={[styles.toyRow, isTablet && styles.toyRowTablet]}>
          {items.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => handleToyPress(item.id)}
              accessibilityRole="button"
              accessibilityLabel={item.inBasket ? 'Take this toy out of the basket' : 'Put this toy in the basket'}
              style={({ pressed }) => [
                styles.toyWrap,
                isTablet && styles.toyWrapTablet,
                pressed && styles.toyWrapPressed
              ]}
            >
              <LinearGradient colors={item.inBasket ? ['#BBF7D0', '#86EFAC'] : ['#FFFFFF', '#FDE68A']} style={styles.toyCard}>
                <Text style={styles.toyEmoji}>{item.emoji}</Text>
                <Text style={styles.toyLabel}>{item.inBasket ? 'In' : 'Tap'}</Text>
              </LinearGradient>
            </Pressable>
          ))}
        </View>

        {allInBasket ? (
          <Pressable
            onPress={resetBasket}
            accessibilityRole="button"
            accessibilityLabel="Take all toys out of the basket"
            style={styles.resetWrap}
          >
            <LinearGradient colors={['#F97316', '#FB7185']} style={styles.resetCard}>
              <Text style={styles.resetText}>Take them out</Text>
            </LinearGradient>
          </Pressable>
        ) : null}
      </View>
    </BabyGameShell>
  );
}

const styles = StyleSheet.create({
  stageCenter: {
    flex: 1,
    minHeight: 260
  },
  stageCenterTablet: {
    maxWidth: 760,
    alignSelf: 'center',
    width: '100%'
  },
  basketCard: {
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 28,
    marginBottom: 10
  },
  basketEmoji: {
    fontSize: 44
  },
  basketLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: palette.textSecondary,
    textTransform: 'uppercase'
  },
  basketText: {
    marginTop: 2,
    fontSize: 19,
    fontWeight: '900',
    color: palette.textPrimary
  },
  toyRow: {
    flex: 1,
    minHeight: 150,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    alignContent: 'stretch'
  },
  toyRowTablet: {
    flexWrap: 'nowrap'
  },
  toyWrap: {
    width: '47%',
    height: '48%'
  },
  toyWrapTablet: {
    flex: 1,
    width: '23%',
    height: '100%'
  },
  toyWrapPressed: {
    transform: [{ scale: 0.98 }]
  },
  toyCard: {
    flex: 1,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center'
  },
  toyEmoji: {
    fontSize: 48
  },
  toyLabel: {
    marginTop: 6,
    fontSize: 17,
    fontWeight: '900',
    color: palette.textPrimary
  },
  resetWrap: {
    height: 52,
    marginTop: 10
  },
  resetCard: {
    flex: 1,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center'
  },
  resetText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF'
  }
});
