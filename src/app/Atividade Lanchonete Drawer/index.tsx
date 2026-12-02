import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import LanchoneteDrawer from './DrawerMenu';

export default function LanchoneteHome() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />

      {/* Cabeçalho azul-escuro com botão do menu drawer e título branco */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerMenuBtn}
          onPress={() => setDrawerOpen(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="menu" size={26} color="#FFFFFF" style={{ marginRight: 10 }} />
          <Text style={styles.headerTitle}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerHubBtn}
          onPress={() => router.push('/')}
        >
          <Text style={styles.headerHubText}>Hub</Text>
        </TouchableOpacity>
      </View>

      {/* Conteúdo da Tela 1 */}
      <View style={styles.contentCenter}>
        <Text style={styles.mainTitle}>Lanchonete do IFRO</Text>
        <Text style={styles.subtitle}>Bem-vindo! Faça seu pedido.</Text>

        <TouchableOpacity
          style={styles.buttonPrimary}
          activeOpacity={0.8}
          onPress={() => router.push('/Atividade Lanchonete Drawer/cardapio')}
        >
          <Text style={styles.buttonPrimaryText}>Ver cardápio</Text>
        </TouchableOpacity>
      </View>

      {/* Drawer Lateral */}
      <LanchoneteDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentScreen="home"
      />
    </SafeAreaView>
  );
}
