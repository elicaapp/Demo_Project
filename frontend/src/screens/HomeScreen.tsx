import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { COLORS } from '../constants/colors';
import { SIZES } from '../constants/sizes';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cerrar Sesión', style: 'destructive', onPress: logout },
      ]
    );
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'OWNER': return 'Dueño';
      case 'EMPLOYEE': return 'Empleado';
      case 'CLIENT': return 'Cliente';
      default: return role;
    }
  };

  const getQuickActions = () => {
    const actions = [];

    if (user?.role === 'OWNER') {
      actions.push(
        {
          title: 'Mis Negocios',
          description: 'Gestiona tus negocios',
          icon: '🏢',
          onPress: () => navigation.navigate('Businesses'),
        },
        {
          title: 'Servicios',
          description: 'Administra tus servicios',
          icon: '⚙️',
          onPress: () => navigation.navigate('Services'),
        },
        {
          title: 'Citas',
          description: 'Revisa las citas',
          icon: '📅',
          onPress: () => navigation.navigate('Appointments'),
        }
      );
    } else if (user?.role === 'EMPLOYEE') {
      actions.push(
        {
          title: 'Citas del Día',
          description: 'Ver citas programadas',
          icon: '📅',
          onPress: () => navigation.navigate('Appointments'),
        },
        {
          title: 'Servicios',
          description: 'Ver servicios disponibles',
          icon: '⚙️',
          onPress: () => navigation.navigate('Services'),
        }
      );
    } else {
      actions.push(
        {
          title: 'Buscar Negocios',
          description: 'Encuentra servicios cerca',
          icon: '🔍',
          onPress: () => navigation.navigate('Businesses'),
        },
        {
          title: 'Mis Citas',
          description: 'Ver mis citas programadas',
          icon: '📅',
          onPress: () => navigation.navigate('Appointments'),
        }
      );
    }

    return actions;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Text style={styles.greeting}>{getWelcomeMessage()}</Text>
          <Text style={styles.userName}>
            {user?.firstName} {user?.lastName}
          </Text>
          <Text style={styles.userRole}>
            {getRoleDisplayName(user?.role || '')}
          </Text>
        </View>
        
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        
        <View style={styles.actionsGrid}>
          {getQuickActions().map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionCard}
              onPress={action.onPress}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionDescription}>{action.description}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Estadísticas</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Citas Hoy</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Servicios</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>Clientes</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SIZES.spacing.lg,
    paddingTop: SIZES.spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: SIZES.fontSize.md,
    color: COLORS.white,
    opacity: 0.9,
  },
  userName: {
    fontSize: SIZES.fontSize.xl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SIZES.spacing.xs,
  },
  userRole: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SIZES.spacing.xs,
  },
  logoutButton: {
    padding: SIZES.spacing.sm,
  },
  logoutText: {
    color: COLORS.white,
    fontSize: SIZES.fontSize.sm,
    fontWeight: '600',
  },
  content: {
    padding: SIZES.spacing.lg,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.lg,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SIZES.spacing.xl,
  },
  actionCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    alignItems: 'center',
    marginBottom: SIZES.spacing.md,
    ...SIZES.shadow.sm,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: SIZES.spacing.sm,
  },
  actionTitle: {
    fontSize: SIZES.fontSize.md,
    fontWeight: '600',
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SIZES.spacing.xs,
  },
  actionDescription: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
  statsContainer: {
    marginTop: SIZES.spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    alignItems: 'center',
    marginHorizontal: SIZES.spacing.xs,
    ...SIZES.shadow.sm,
  },
  statNumber: {
    fontSize: SIZES.fontSize.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    marginTop: SIZES.spacing.xs,
  },
});
