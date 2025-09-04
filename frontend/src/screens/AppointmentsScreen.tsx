import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../constants/api';
import { COLORS } from '../constants/colors';
import { SIZES } from '../constants/sizes';
import { Appointment, AppointmentListResponse } from '../types/appointment.types';

interface AppointmentsScreenProps {
  navigation: any;
}

export const AppointmentsScreen: React.FC<AppointmentsScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'today' | 'upcoming' | 'past'>('today');

  useEffect(() => {
    loadAppointments();
  }, [user, selectedTab]);

  const loadAppointments = async () => {
    try {
      setIsLoading(true);
      
      let endpoint = '';
      let params = new URLSearchParams({
        page: '1',
        limit: '50',
      });

      if (user?.role === 'CLIENT') {
        endpoint = API_ENDPOINTS.APPOINTMENTS.MY_APPOINTMENTS;
      } else {
        // Para dueños y empleados, necesitaríamos el businessId
        if (user?.businessId) {
          endpoint = API_ENDPOINTS.APPOINTMENTS.BY_BUSINESS(user.businessId);
        } else {
          setAppointments([]);
          return;
        }
      }

      // Agregar filtros por fecha según la pestaña seleccionada
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      switch (selectedTab) {
        case 'today':
          params.append('dateFrom', today.toISOString().split('T')[0]);
          params.append('dateTo', today.toISOString().split('T')[0]);
          break;
        case 'upcoming':
          params.append('dateFrom', tomorrow.toISOString().split('T')[0]);
          break;
        case 'past':
          params.append('dateTo', today.toISOString().split('T')[0]);
          break;
      }

      const response = await apiService.get<AppointmentListResponse>(
        `${endpoint}?${params}`
      );

      if (response.success && response.data) {
        setAppointments(response.data.appointments);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las citas');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadAppointments();
  };

  const handleAppointmentPress = (appointment: Appointment) => {
    navigation.navigate('AppointmentDetail', { appointment });
  };

  const handleCreateAppointment = () => {
    if (user?.role === 'CLIENT') {
      navigation.navigate('CreateAppointment');
    } else {
      Alert.alert('Error', 'Solo los clientes pueden crear citas');
    }
  };

  const handleStatusChange = async (appointmentId: string, newStatus: string) => {
    try {
      let endpoint = '';
      
      if (newStatus === 'CANCELLED') {
        endpoint = API_ENDPOINTS.APPOINTMENTS.CANCEL(appointmentId);
      } else if (newStatus === 'CONFIRMED') {
        endpoint = API_ENDPOINTS.APPOINTMENTS.CONFIRM(appointmentId);
      }

      if (endpoint) {
        await apiService.put(endpoint);
        loadAppointments(); // Recargar la lista
        Alert.alert('Éxito', 'Estado de la cita actualizado');
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el estado de la cita');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return COLORS.warning;
      case 'CONFIRMED': return COLORS.success;
      case 'IN_PROGRESS': return COLORS.info;
      case 'COMPLETED': return COLORS.gray[600];
      case 'CANCELLED': return COLORS.error;
      case 'NO_SHOW': return COLORS.gray[500];
      default: return COLORS.gray[500];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pendiente';
      case 'CONFIRMED': return 'Confirmada';
      case 'IN_PROGRESS': return 'En Progreso';
      case 'COMPLETED': return 'Completada';
      case 'CANCELLED': return 'Cancelada';
      case 'NO_SHOW': return 'No se presentó';
      default: return status;
    }
  };

  const renderAppointmentItem = ({ item }: { item: Appointment }) => (
    <TouchableOpacity
      style={styles.appointmentCard}
      onPress={() => handleAppointmentPress(item)}
    >
      <View style={styles.appointmentHeader}>
        <View style={styles.appointmentInfo}>
          <Text style={styles.serviceName}>{item.service.name}</Text>
          <Text style={styles.businessName}>{item.business.name}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>
      
      <View style={styles.appointmentDetails}>
        <View style={styles.dateTimeContainer}>
          <Text style={styles.dateText}>{formatDate(item.date)}</Text>
          <Text style={styles.timeText}>{formatTime(item.date)}</Text>
        </View>
        
        <View style={styles.durationContainer}>
          <Text style={styles.durationText}>{item.duration} min</Text>
        </View>
      </View>

      {user?.role !== 'CLIENT' && (
        <Text style={styles.clientName}>
          Cliente: {item.client.firstName} {item.client.lastName}
        </Text>
      )}

      {item.notes && (
        <Text style={styles.notesText} numberOfLines={2}>
          Notas: {item.notes}
        </Text>
      )}

      <View style={styles.appointmentActions}>
        {item.status === 'PENDING' && user?.role !== 'CLIENT' && (
          <TouchableOpacity
            style={[styles.actionButton, styles.confirmButton]}
            onPress={() => handleStatusChange(item.id, 'CONFIRMED')}
          >
            <Text style={styles.actionButtonText}>Confirmar</Text>
          </TouchableOpacity>
        )}
        
        {(item.status === 'PENDING' || item.status === 'CONFIRMED') && (
          <TouchableOpacity
            style={[styles.actionButton, styles.cancelButton]}
            onPress={() => handleStatusChange(item.id, 'CANCELLED')}
          >
            <Text style={styles.actionButtonText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No hay citas</Text>
      <Text style={styles.emptyStateText}>
        {selectedTab === 'today' && 'No tienes citas programadas para hoy'}
        {selectedTab === 'upcoming' && 'No tienes citas próximas'}
        {selectedTab === 'past' && 'No tienes citas anteriores'}
      </Text>
    </View>
  );

  const renderTabButton = (tab: 'today' | 'upcoming' | 'past', title: string) => (
    <TouchableOpacity
      style={[styles.tabButton, selectedTab === tab && styles.tabButtonActive]}
      onPress={() => setSelectedTab(tab)}
    >
      <Text style={[styles.tabButtonText, selectedTab === tab && styles.tabButtonTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.tabContainer}>
          {renderTabButton('today', 'Hoy')}
          {renderTabButton('upcoming', 'Próximas')}
          {renderTabButton('past', 'Anteriores')}
        </View>
        
        {user?.role === 'CLIENT' && (
          <TouchableOpacity style={styles.addButton} onPress={handleCreateAppointment}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={appointments}
        renderItem={renderAppointmentItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
          />
        }
        ListEmptyComponent={!isLoading ? renderEmptyState : null}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    padding: SIZES.spacing.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: 'center',
  },
  tabContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.gray[100],
    borderRadius: SIZES.borderRadius.md,
    padding: SIZES.spacing.xs,
  },
  tabButton: {
    flex: 1,
    paddingVertical: SIZES.spacing.sm,
    alignItems: 'center',
    borderRadius: SIZES.borderRadius.sm,
  },
  tabButtonActive: {
    backgroundColor: COLORS.white,
    ...SIZES.shadow.sm,
  },
  tabButtonText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  tabButtonTextActive: {
    color: COLORS.primary,
  },
  addButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SIZES.spacing.md,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: SIZES.fontSize.xl,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: SIZES.spacing.md,
  },
  appointmentCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    marginBottom: SIZES.spacing.md,
    ...SIZES.shadow.sm,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.spacing.sm,
  },
  appointmentInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.xs,
  },
  businessName: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: SIZES.spacing.sm,
    paddingVertical: SIZES.spacing.xs,
    borderRadius: SIZES.borderRadius.sm,
  },
  statusText: {
    fontSize: SIZES.fontSize.xs,
    color: COLORS.white,
    fontWeight: '600',
  },
  appointmentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.spacing.sm,
  },
  dateTimeContainer: {
    flex: 1,
  },
  dateText: {
    fontSize: SIZES.fontSize.md,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  timeText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
  },
  durationContainer: {
    alignItems: 'flex-end',
  },
  durationText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
  },
  clientName: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    marginBottom: SIZES.spacing.xs,
  },
  notesText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    fontStyle: 'italic',
    marginBottom: SIZES.spacing.sm,
  },
  appointmentActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SIZES.spacing.sm,
  },
  actionButton: {
    paddingHorizontal: SIZES.spacing.md,
    paddingVertical: SIZES.spacing.sm,
    borderRadius: SIZES.borderRadius.sm,
  },
  confirmButton: {
    backgroundColor: COLORS.success,
  },
  cancelButton: {
    backgroundColor: COLORS.error,
  },
  actionButtonText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.white,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SIZES.spacing.xxl,
  },
  emptyStateTitle: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.sm,
  },
  emptyStateText: {
    fontSize: SIZES.fontSize.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    paddingHorizontal: SIZES.spacing.lg,
  },
});
