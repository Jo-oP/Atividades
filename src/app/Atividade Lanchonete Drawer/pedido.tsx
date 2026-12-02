import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import LanchoneteDrawer from './DrawerMenu';

export default function LanchonetePedido() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleVoltarAoInicio = () => {
    try {
      if (typeof router.dismissAll === 'function') {
        router.dismissAll();
      } else {
        router.replace('/Atividade Lanchonete Drawer');
      }
    } catch {
      router.replace('/Atividade Lanchonete Drawer');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />

      {/* Cabeçalho azul-escuro com seta e título brancos */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBackBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.headerBackArrow}>{'<'}</Text>
          <Text style={styles.headerTitle}>Pedido</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{ marginLeft: 'auto', padding: 6 }}
          onPress={() => setDrawerOpen(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="menu" size={26} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Conteúdo da Tela 3 */}
      <View style={styles.contentCenter}>
        <View style={styles.okCircle}>
          <Text style={styles.okText}>OK</Text>
        </View>

        <Text style={styles.confirmedTitle}>Pedido confirmado!</Text>
        <Text style={styles.confirmedSubtitle}>Em breve ficará pronto.</Text>

        <TouchableOpacity
          style={styles.buttonSecondary}
          activeOpacity={0.8}
          onPress={handleVoltarAoInicio}
        >
          <Text style={styles.buttonSecondaryText}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>

      {/* Drawer Lateral */}
      <LanchoneteDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentScreen="pedido"
      />
    </SafeAreaView>
  );
}
