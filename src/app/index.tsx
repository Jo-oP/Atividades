import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Animated,
  TouchableOpacity,
  Modal,
  FlatList,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { styles } from './Home/styles';
import { Ionicons } from '@expo/vector-icons';

// ────────────────────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────────────────────

const SKILLS = [
  'React Native', 'TypeScript', 'JavaScript', 'Expo', 'Node.js',
  'Git', 'REST APIs', 'SQL',
];

const ACTIVITIES = [
  { id: 'a1',  label: 'Atividade 1',  desc: 'Foto e Botões',          icon: '📷', route: '/Atividade 01' },
  { id: 'a2',  label: 'Atividade 2',  desc: 'Tela de Login',          icon: '🔐', route: '/Atividade 02' },
  { id: 'a3c', label: 'Atividade 3a', desc: 'Cadastro Contato',       icon: '📇', route: '/Atividade 03-Contato' },
  { id: 'a3a', label: 'Atividade 3b', desc: 'Cadastro Aluno',         icon: '🎓', route: '/Atividade 03-Aluno' },
  { id: 'a4',  label: 'Atividade 4',  desc: 'Contador useState',      icon: '🔢', route: '/Atividade 04' },
  { id: 'a5',  label: 'Atividade 5',  desc: 'Cadastro Usuário',       icon: '👤', route: '/Atividade 05' },
  { id: 'a6',  label: 'Atividade 6',  desc: 'Cálculo Ração',          icon: '🐾', route: '/Atividade 06' },
  { id: 'a7',  label: 'Atividade 7',  desc: 'Seguro Veicular',        icon: '🚗', route: '/Atividade 07' },
  { id: 'a8',  label: 'Atividade 8',  desc: 'Map',                    icon: '🗺️', route: '/Atividade 08-Map' },
  { id: 'a9f', label: 'Atividade 9a', desc: 'FlatList',               icon: '📋', route: '/Atividade 09-Flatlist' },
  { id: 'a9m', label: 'Atividade 9b', desc: 'Map',                    icon: '📍', route: '/Atividade 09-Map' },
  { id: 'a10', label: 'Atividade 10', desc: 'Navegação – Filmes',     icon: '🎬', route: '/Atividade 10-Navegacao' },
  { id: 'aad', label: 'Adega',        desc: 'Navegação Tabs',         icon: '🍷', route: '/Atividade Adega' },
  { id: 'aln',  label: 'Lanchonete',         desc: 'Navegação Stack',        icon: '🍔', route: '/Atividade Lanchonete' },
  { id: 'alnd', label: 'Lanchonete Drawer',  desc: 'Navegação Drawer',       icon: '🍟', route: '/Atividade Lanchonete Drawer' },
  { id: 'aaxi', label: 'Atividade Axios',    desc: 'Consumo de APIs',        icon: '🌐', route: '/Atividade Axios' },
  { id: 'tpz',  label: 'PizzariaTop',        desc: 'API REST & CRUD',        icon: '🍕', route: '/TrabalhoPizzariaTop' },
];

// ────────────────────────────────────────────────────────────────────────────
// Drawer Overlay Component
// ────────────────────────────────────────────────────────────────────────────

function DrawerMenu({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const translateX = useRef(new Animated.Value(-320)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [rendered, setRendered] = React.useState(false);

  React.useEffect(() => {
    if (visible) {
      setRendered(true);
      Animated.parallel([
        Animated.spring(translateX, { toValue: 0, useNativeDriver: true, speed: 20, bounciness: 4 }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, { toValue: -320, duration: 220, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(() => setRendered(false));
    }
  }, [visible]);

  const handleNavigate = (route: string) => {
    onClose();
    setTimeout(() => router.push(route as any), 250);
  };

  if (!visible && !rendered) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" />
      {/* Backdrop */}
      <Animated.View
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          opacity,
        }}
      >
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} activeOpacity={1} />
      </Animated.View>

      {/* Drawer panel */}
      <Animated.View
        style={{
          position: 'absolute', top: 0, bottom: 0, left: 0, width: 300,
          backgroundColor: '#0D0A1A',
          borderRightWidth: 1,
          borderRightColor: 'rgba(139, 92, 246, 0.3)',
          transform: [{ translateX }],
          shadowColor: '#8B5CF6',
          shadowOffset: { width: 6, height: 0 },
          shadowOpacity: 0.25,
          shadowRadius: 20,
          elevation: 20,
        }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* Drawer header */}
          <View style={{
            padding: 24,
            borderBottomWidth: 1,
            borderBottomColor: 'rgba(139, 92, 246, 0.2)',
            backgroundColor: '#1A1030',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <View style={{
                width: 54, height: 54, borderRadius: 27,
                backgroundColor: '#2D1B69',
                borderWidth: 2, borderColor: '#8B5CF6',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 22, fontWeight: '900', color: '#C4B5FD' }}>JP</Text>
              </View>
              <TouchableOpacity onPress={onClose} style={{
                width: 36, height: 36, borderRadius: 10,
                backgroundColor: 'rgba(139,92,246,0.15)',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Ionicons name="close" size={20} color="#A78BFA" />
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#FFFFFF' }}>João Paulo Neves</Text>
            <Text style={{ fontSize: 12, color: '#A78BFA', fontWeight: '600', letterSpacing: 1, marginTop: 2 }}>
              JUNIOR DEVELOPER
            </Text>
          </View>

          {/* Section label */}
          <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#6B7280', letterSpacing: 2.5, textTransform: 'uppercase' }}>
              Atividades
            </Text>
          </View>

          {/* List */}
          <FlatList
            data={ACTIVITIES}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleNavigate(item.route)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 13,
                  paddingHorizontal: 12,
                  borderRadius: 14,
                  marginBottom: 4,
                  backgroundColor: 'transparent',
                }}
                activeOpacity={0.7}
              >
                <View style={{
                  width: 38, height: 38, borderRadius: 10,
                  backgroundColor: 'rgba(139, 92, 246, 0.15)',
                  alignItems: 'center', justifyContent: 'center',
                  marginRight: 14,
                }}>
                  <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#E9D5FF' }}>{item.label}</Text>
                  <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 1 }}>{item.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="rgba(139,92,246,0.5)" />
              </TouchableOpacity>
            )}
          />

          {/* Footer */}
          <View style={{
            padding: 20,
            borderTopWidth: 1,
            borderTopColor: 'rgba(139, 92, 246, 0.15)',
          }}>
            <Text style={{ fontSize: 11, color: '#4B5563', textAlign: 'center' }}>
              Portfolio · João Paulo Neves · 2026
            </Text>
          </View>
        </SafeAreaView>
      </Animated.View>
    </Modal>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// Main Portfolio Screen
// ────────────────────────────────────────────────────────────────────────────

export default function Hub() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D0A1A" />

      {/* ── Hamburger button ── */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setDrawerOpen(true)}
        activeOpacity={0.75}
      >
        <Ionicons name="menu" size={24} color="#C4B5FD" />
      </TouchableOpacity>

      {/* ── Drawer ── */}
      <DrawerMenu visible={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero / Avatar ── */}
        <View style={styles.hero}>
          <View style={styles.heroBg} />
          <View style={styles.heroGlow} />

          {/* Space for hamburger */}
          <View style={{ height: 44, width: '100%' }} />

          <View style={styles.avatarContainer}>
            <Text style={styles.avatarInitials}>JP</Text>
          </View>

          <Text style={styles.name}>João Paulo Neves</Text>
          <Text style={styles.role}>Junior Developer</Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}><Text style={styles.badgeText}>⚡ React Native</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>📘 TypeScript</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>🎓 Em formação</Text></View>
          </View>
        </View>

        {/* ── About ── */}
        <Text style={styles.sectionTitle}>Sobre mim</Text>
        <View style={styles.aboutCard}>
          <Text style={styles.aboutText}>
            Desenvolvedor júnior apaixonado por tecnologia e inovação. Atualmente estudando
            desenvolvimento mobile com <Text style={{ color: '#A78BFA', fontWeight: '700' }}>React Native</Text> e{' '}
            <Text style={{ color: '#A78BFA', fontWeight: '700' }}>Expo</Text>, criando aplicativos
            modernos e funcionais. Sempre em busca de novos desafios e aprendizados! 🚀
          </Text>
        </View>

        {/* ── Skills ── */}
        <Text style={styles.sectionTitle}>Tecnologias</Text>
        <View style={styles.skillsGrid}>
          {SKILLS.map((s) => (
            <View key={s} style={styles.skillChip}>
              <Text style={styles.skillChipText}>{s}</Text>
            </View>
          ))}
        </View>

        {/* ── Activities ── */}
        <View style={styles.atividadesHeader}>
          <Text style={styles.sectionTitle}>Atividades</Text>
          <Text style={styles.atividadesHint}>☰ Use o menu lateral</Text>
        </View>

        {/* Grid 2×N of activity cards */}
        {Array.from({ length: Math.ceil(ACTIVITIES.length / 2) }).map((_, row) => {
          const left = ACTIVITIES[row * 2];
          const right = ACTIVITIES[row * 2 + 1];
          return (
            <View key={row} style={styles.cardRow}>
              {left && (
                <Pressable
                  style={({ pressed }) => [
                    styles.activityCard,
                    pressed && styles.activityCardPressed,
                  ]}
                  onPress={() => router.push(left.route as any)}
                >
                  <View style={styles.activityCardIcon}>
                    <Text style={styles.activityCardIconText}>{left.icon}</Text>
                  </View>
                  <Text style={styles.activityCardTitle}>{left.label}</Text>
                  <Text style={styles.activityCardDesc}>{left.desc}</Text>
                </Pressable>
              )}
              {right && (
                <Pressable
                  style={({ pressed }) => [
                    styles.activityCard,
                    pressed && styles.activityCardPressed,
                  ]}
                  onPress={() => router.push(right.route as any)}
                >
                  <View style={styles.activityCardIcon}>
                    <Text style={styles.activityCardIconText}>{right.icon}</Text>
                  </View>
                  <Text style={styles.activityCardTitle}>{right.label}</Text>
                  <Text style={styles.activityCardDesc}>{right.desc}</Text>
                </Pressable>
              )}
            </View>
          );
        })}

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Feito com ❤️ por{' '}
            <Text style={styles.footerHighlight}>João Paulo Neves</Text>
          </Text>
          <Text style={[styles.footerText, { marginTop: 4 }]}>
            React Native · Expo SDK 54
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
