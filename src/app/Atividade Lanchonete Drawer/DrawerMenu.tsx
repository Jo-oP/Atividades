import React, { useRef, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { styles } from './styles';

interface DrawerMenuProps {
  visible: boolean;
  onClose: () => void;
  currentScreen?: 'home' | 'cardapio' | 'pedido';
}

export default function LanchoneteDrawer({ visible, onClose, currentScreen = 'home' }: DrawerMenuProps) {
  const translateX = useRef(new Animated.Value(-300)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const [rendered, setRendered] = React.useState(false);

  useEffect(() => {
    if (visible) {
      setRendered(true);
      Animated.parallel([
        Animated.spring(translateX, { toValue: 0, useNativeDriver: true, speed: 20, bounciness: 3 }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateX, { toValue: -300, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start(() => setRendered(false));
    }
  }, [visible]);

  const handleNavigate = (path: string) => {
    onClose();
    setTimeout(() => {
      router.push(path as any);
    }, 200);
  };

  if (!visible && !rendered) return null;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <StatusBar backgroundColor="rgba(0,0,0,0.5)" />
      {/* Backdrop */}
      <Animated.View style={[styles.drawerOverlay, { opacity }]}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} activeOpacity={1} />
      </Animated.View>

      {/* Drawer painel */}
      <Animated.View style={[styles.drawerPanel, { transform: [{ translateX }] }]}>
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerBrand}>🍔 Lanchonete IFRO</Text>
          <Text style={styles.drawerSubtitle}>Menu de navegação</Text>
        </View>

        <TouchableOpacity
          style={[styles.drawerItem, currentScreen === 'home' && styles.drawerItemActive]}
          onPress={() => handleNavigate('/Atividade Lanchonete Drawer')}
        >
          <Text style={styles.drawerItemIcon}>🏠</Text>
          <Text style={[styles.drawerItemText, currentScreen === 'home' && styles.drawerItemTextActive]}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.drawerItem, currentScreen === 'cardapio' && styles.drawerItemActive]}
          onPress={() => handleNavigate('/Atividade Lanchonete Drawer/cardapio')}
        >
          <Text style={styles.drawerItemIcon}>📜</Text>
          <Text style={[styles.drawerItemText, currentScreen === 'cardapio' && styles.drawerItemTextActive]}>
            Cardápio
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.drawerItem, currentScreen === 'pedido' && styles.drawerItemActive]}
          onPress={() => handleNavigate('/Atividade Lanchonete Drawer/pedido')}
        >
          <Text style={styles.drawerItemIcon}>✅</Text>
          <Text style={[styles.drawerItemText, currentScreen === 'pedido' && styles.drawerItemTextActive]}>
            Pedido
          </Text>
        </TouchableOpacity>

        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 12 }} />

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => handleNavigate('/')}
        >
          <Text style={styles.drawerItemIcon}>🔙</Text>
          <Text style={styles.drawerItemText}>Voltar ao Hub</Text>
        </TouchableOpacity>
      </Animated.View>
    </Modal>
  );
}

