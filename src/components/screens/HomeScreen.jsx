import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '../common/Screen';
import { useSettings } from '../../contexts/SettingsContext';
import {
  childStages,
  childStagesById,
  getFeaturedGamesForStage,
  skillAreasById
} from '../../utils/constants';
import { palette } from '../../theme/palette';

function HeaderButton({ label, title, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={styles.roundButton}
    >
      <Text style={styles.roundButtonText}>{label}</Text>
    </Pressable>
  );
}

function GameCard({ game, caption, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.gameWrap, pressed && styles.pressed]}>
      <LinearGradient colors={game.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gameCard}>
        <View style={styles.gameTop}>
          <Text style={styles.gameIcon}>{game.icon}</Text>
          <Text style={styles.gameTitle}>{game.title}</Text>
        </View>
        <View style={styles.gameBottom}>
          <Text style={styles.gameCaption}>{caption || game.learningGoal}</Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

function StageCard({ stage, selected, onPress, isTablet }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${stage.title}, ${stage.ageLabel}`}
      style={({ pressed }) => [
        styles.stageCard,
        isTablet && styles.stageCardTablet,
        selected && styles.stageCardActive,
        pressed && styles.pressed
      ]}
    >
      <View style={styles.stageTopRow}>
        <View>
          <Text style={styles.stageTitle}>{stage.title}</Text>
          <Text style={styles.stageAge}>{stage.ageLabel}</Text>
        </View>
        {selected ? <Text style={styles.stageSelected}>Selected</Text> : null}
      </View>
      <Text style={styles.stageBody}>{stage.description}</Text>
      <View style={styles.stagePills}>
        {stage.featuredSkills.map((skillId) => (
          <View key={skillId} style={styles.stagePill}>
            <Text style={styles.stagePillText}>{skillAreasById[skillId]?.title || skillId}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

export function HomeScreen({ navigation }) {
  const { childStageId, setChildStageId } = useSettings();
  const selectedStage = childStagesById[childStageId] || null;
  const featuredGames = selectedStage ? getFeaturedGamesForStage(selectedStage.id) : [];
  const primaryGame = featuredGames[0] || null;
  const alternateGames = featuredGames.slice(1);

  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <Screen scroll contentStyle={isTablet ? styles.tabletContent : undefined}>
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>Cheery Cubs</Text>
        <View style={styles.headerActions}>
          <HeaderButton title="Sticker book" label={'\u{1F3C6}'} onPress={() => navigation.navigate('StickerBook')} />
          <HeaderButton title="Parent dashboard" label={'\u{1F4CA}'} onPress={() => navigation.navigate('Dashboard')} />
          <HeaderButton title="Settings" label={'\u2699\uFE0F'} onPress={() => navigation.navigate('Settings')} />
        </View>
      </View>

      <LinearGradient colors={['#FFEDD5', '#FFFFFF']} style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>Made for parents</Text>
        </View>
        <Text style={styles.brand}>Choose a stage and start playing.</Text>
        <Text style={styles.subheading}>We’ll recommend the strongest games for your child’s age today.</Text>
        <Pressable
          onPress={() => navigation.navigate('AllGames')}
          accessibilityRole="button"
          accessibilityLabel="Browse all games"
          style={styles.browseButton}
        >
          <Text style={styles.browseButtonText}>Browse all games</Text>
        </Pressable>
      </LinearGradient>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Choose an age range</Text>
        <Text style={styles.sectionHint}>Pick the stage that feels right today.</Text>
        <View style={[styles.stageGrid, isTablet && styles.stageGridTablet]}>
          {childStages.map((stage) => (
            <StageCard
              key={stage.id}
              stage={stage}
              selected={childStageId === stage.id}
              onPress={() => setChildStageId(stage.id)}
              isTablet={isTablet}
            />
          ))}
        </View>
      </View>

      {selectedStage ? (
        <>
          {primaryGame ? (
            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <View>
                  <Text style={styles.sectionLabel}>Start here</Text>
                  <Text style={styles.sectionHint}>A strong first pick for {selectedStage.title.toLowerCase()}.</Text>
                </View>
                <View style={styles.stageSummaryPill}>
                  <Text style={styles.stageSummaryText}>{selectedStage.ageLabel}</Text>
                </View>
              </View>

              <Pressable
                onPress={() => navigation.navigate(primaryGame.route)}
                accessibilityRole="button"
                accessibilityLabel={`Start ${primaryGame.title}`}
                style={({ pressed }) => [styles.primaryCardWrap, pressed && styles.pressed]}
              >
                <LinearGradient colors={primaryGame.colors} style={styles.primaryCard}>
                  <View style={styles.primaryIconWrap}>
                    <Text style={styles.primaryIcon}>{primaryGame.icon}</Text>
                  </View>
                  <View style={styles.primaryCopy}>
                    <Text style={styles.primaryEyebrow}>Recommended game</Text>
                    <Text style={styles.primaryTitle}>{primaryGame.title}</Text>
                    <Text style={styles.primaryBody}>{primaryGame.learningGoal}</Text>
                  </View>
                  <View style={styles.primaryAction}>
                    <Text style={styles.primaryActionText}>Start</Text>
                  </View>
                </LinearGradient>
              </Pressable>

              {alternateGames.length > 0 ? (
                <View style={styles.alternateGrid}>
                  {alternateGames.map((game) => (
                    <Pressable
                      key={game.route}
                      onPress={() => navigation.navigate(game.route)}
                      accessibilityRole="button"
                      accessibilityLabel={`Start ${game.title}`}
                      style={({ pressed }) => [styles.alternateWrap, pressed && styles.pressed]}
                    >
                      <LinearGradient colors={game.colors} style={styles.alternateCard}>
                        <Text style={styles.alternateIcon}>{game.icon}</Text>
                        <View style={styles.alternateCopy}>
                          <Text style={styles.alternateTitle}>{game.title}</Text>
                          <Text style={styles.alternateBody} numberOfLines={2}>{game.learningGoal}</Text>
                        </View>
                      </LinearGradient>
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </View>
          ) : null}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 14
  },
  headerEyebrow: {
    fontSize: 26,
    fontWeight: '800',
    color: palette.textPrimary
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10
  },
  roundButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.96)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3
  },
  roundButtonText: {
    fontSize: 22
  },
  heroCard: {
    borderRadius: 32,
    padding: 22,
    marginBottom: 22,
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 12
  },
  heroBadgeText: {
    fontSize: 13,
    fontWeight: '800',
    color: palette.textPrimary
  },
  brand: {
    fontSize: 31,
    fontWeight: '800',
    color: palette.textPrimary,
    lineHeight: 38
  },
  subheading: {
    marginTop: 8,
    fontSize: 17,
    color: palette.textSecondary,
    lineHeight: 24
  },
  browseButton: {
    alignSelf: 'flex-start',
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12
  },
  browseButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: palette.textPrimary
  },
  section: {
    marginBottom: 22
  },
  sectionLabel: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.textSecondary,
    marginBottom: 4
  },
  sectionHint: {
    fontSize: 14,
    color: palette.textSecondary,
    marginBottom: 12,
    lineHeight: 20
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12
  },
  stageSummaryPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  stageSummaryText: {
    fontSize: 13,
    fontWeight: '800',
    color: palette.textPrimary
  },
  stageGrid: {
    gap: 12
  },
  stageGridTablet: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  stageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 18,
    shadowColor: palette.shadow,
    shadowOpacity: 1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2
  },
  stageCardTablet: {
    flex: 1,
    maxWidth: 400
  },
  stageCardActive: {
    borderWidth: 3,
    borderColor: palette.secondary,
    backgroundColor: '#F0FDFA'
  },
  stageTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    alignItems: 'flex-start'
  },
  stageTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.textPrimary
  },
  stageAge: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '700',
    color: palette.secondary
  },
  stageSelected: {
    fontSize: 12,
    fontWeight: '800',
    color: palette.secondary,
    textTransform: 'uppercase'
  },
  stageBody: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: palette.textSecondary
  },
  stagePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12
  },
  stagePill: {
    backgroundColor: '#F8FAFC',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  stagePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.textSecondary
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  gameWrap: {
    width: '47%'
  },
  gameCard: {
    borderRadius: 32,
    height: 196,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    shadowColor: 'rgba(0,0,0,0.12)',
    shadowOpacity: 1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4
  },
  gameTop: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  gameIcon: {
    fontSize: 42
  },
  gameTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center'
  },
  gameBottom: {
    width: '100%',
    minHeight: 52,
    justifyContent: 'flex-end'
  },
  gameCaption: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    textAlign: 'center'
  },
  skillChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 11
  },
  skillChipActive: {
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#93C5FD'
  },
  skillChipIcon: {
    fontSize: 16
  },
  skillChipText: {
    fontSize: 14,
    fontWeight: '800',
    color: palette.textPrimary
  },
  skillChipTextActive: {
    color: '#1D4ED8'
  },
  skillHeroCard: {
    borderRadius: 28,
    padding: 20,
    marginBottom: 18
  },
  skillHeroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.textPrimary
  },
  skillHeroBody: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: palette.textSecondary
  },
  emptyStageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 20,
    marginBottom: 18
  },
  emptyStageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: palette.textPrimary
  },
  emptyStageBody: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
    color: palette.textSecondary
  },
  pressed: {
    transform: [{ scale: 0.98 }]
  },
  primaryCardWrap: {
    borderRadius: 28,
    overflow: 'hidden',
    marginTop: 12
  },
  primaryCard: {
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.12)',
    shadowOpacity: 1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4
  },
  primaryIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16
  },
  primaryIcon: {
    fontSize: 28
  },
  primaryCopy: {
    flex: 1
  },
  primaryEyebrow: {
    fontSize: 13,
    fontWeight: '700',
    color: palette.textSecondary,
    textTransform: 'uppercase',
    marginBottom: 4
  },
  primaryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: palette.textPrimary
  },
  primaryBody: {
    fontSize: 14,
    color: palette.textSecondary,
    lineHeight: 20
  },
  primaryAction: {
    backgroundColor: palette.secondary,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginLeft: 12
  },
  primaryActionText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center'
  },
  alternateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16
  },
  alternateWrap: {
    width: '48%',
    borderRadius: 28,
    overflow: 'hidden'
  },
  alternateCard: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    shadowColor: 'rgba(0,0,0,0.12)',
    shadowOpacity: 1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4
  },
  alternateIcon: {
    fontSize: 24,
    marginRight: 12
  },
  alternateCopy: {
    flex: 1
  },
  alternateTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: palette.textPrimary
  },
  alternateBody: {
    fontSize: 14,
    color: palette.textSecondary,
    lineHeight: 20
  },
  tabletContent: {
    paddingHorizontal: 16
  }
});
