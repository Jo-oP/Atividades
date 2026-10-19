import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0A1A',
  },

  // ── Header / Hero ──────────────────────────────────────────
  hero: {
    width: '100%',
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'relative',
  },
  heroBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#1A1030',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  heroGlow: {
    position: 'absolute',
    top: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(139, 92, 246, 0.18)',
  },

  avatarContainer: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    backgroundColor: '#2D1B69',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
  avatarInitials: {
    fontSize: 38,
    fontWeight: '900',
    color: '#C4B5FD',
    letterSpacing: 2,
  },

  name: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  role: {
    fontSize: 15,
    color: '#A78BFA',
    marginTop: 4,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  badgeRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.5)',
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
  },
  badgeText: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: '700',
  },

  // ── Content ─────────────────────────────────────────────────
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#8B5CF6',
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: 14,
    marginTop: 10,
  },

  // ── About card ───────────────────────────────────────────────
  aboutCard: {
    backgroundColor: '#1A1030',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
    marginBottom: 28,
  },
  aboutText: {
    fontSize: 14,
    color: '#D1D5DB',
    lineHeight: 22,
  },

  // ── Skills grid ──────────────────────────────────────────────
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  skillChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: '#1F0F4D',
    borderWidth: 1,
    borderColor: 'rgba(167, 139, 250, 0.25)',
  },
  skillChipText: {
    color: '#C4B5FD',
    fontSize: 13,
    fontWeight: '700',
  },

  // ── Atividades heading ───────────────────────────────────────
  atividadesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  atividadesHint: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },

  // ── Activity card ────────────────────────────────────────────
  cardRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  activityCard: {
    flex: 1,
    backgroundColor: '#160D35',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
    alignItems: 'flex-start',
  },
  activityCardPressed: {
    backgroundColor: '#2D1B69',
    borderColor: 'rgba(139, 92, 246, 0.6)',
    transform: [{ scale: 0.97 }],
  },
  activityCardIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  activityCardIconText: {
    fontSize: 18,
  },
  activityCardTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#E9D5FF',
    marginBottom: 4,
  },
  activityCardDesc: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
  },

  // ── Footer ───────────────────────────────────────────────────
  footer: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#4B5563',
  },
  footerHighlight: {
    color: '#8B5CF6',
    fontWeight: '700',
  },

  // ── Hamburger button ─────────────────────────────────────────
  menuButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    zIndex: 100,
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // header container
  headerContainer: {
    width: '100%',
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
});