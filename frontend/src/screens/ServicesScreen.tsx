import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  RefreshControl,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { API_ENDPOINTS } from '../constants/api';
import { COLORS } from '../constants/colors';
import { SIZES } from '../constants/sizes';
import { Service, ServiceListResponse } from '../types/service.types';

interface ServicesScreenProps {
  navigation: any;
}

export const ServicesScreen: React.FC<ServicesScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null);

  useEffect(() => {
    if (user?.role === 'OWNER' && user.businessId) {
      setSelectedBusiness(user.businessId);
      loadServices(user.businessId);
    } else {
      // Para empleados y clientes, cargar servicios de todos los negocios
      loadAllServices();
    }
  }, [user]);

  const loadServices = async (businessId: string, search: string = '') => {
    try {
      setIsLoading(true);
      
      const params = new URLSearchParams({
        page: '1',
        limit: '50',
        ...(search && { search }),
      });

      const response = await apiService.get<ServiceListResponse>(
        `${API_ENDPOINTS.SERVICES.BY_BUSINESS(businessId)}?${params}`
      );

      if (response.success && response.data) {
        setServices(response.data.services);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los servicios');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadAllServices = async () => {
    try {
      setIsLoading(true);
      // Aquí podrías implementar un endpoint para obtener servicios de todos los negocios
      // Por ahora, mostraremos un mensaje
      setServices([]);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los servicios');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    if (selectedBusiness) {
      loadServices(selectedBusiness, searchQuery);
    } else {
      loadAllServices();
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (selectedBusiness) {
      loadServices(selectedBusiness, query);
    }
  };

  const handleServicePress = (service: Service) => {
    navigation.navigate('ServiceDetail', { service });
  };

  const handleCreateService = () => {
    if (user?.role !== 'OWNER') {
      Alert.alert('Error', 'Solo los dueños pueden crear servicios');
      return;
    }
    if (!selectedBusiness) {
      Alert.alert('Error', 'Selecciona un negocio primero');
      return;
    }
    navigation.navigate('CreateService', { businessId: selectedBusiness });
  };

  const formatPrice = (price: number) => {
    return `€${price.toFixed(2)}`;
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
  };

  const renderServiceItem = ({ item }: { item: Service }) => (
    <TouchableOpacity
      style={styles.serviceCard}
      onPress={() => handleServicePress(item)}
    >
      <View style={styles.serviceHeader}>
        <View style={styles.serviceInfo}>
          <Text style={styles.serviceName}>{item.name}</Text>
          <Text style={styles.businessName}>{item.business.name}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
          <Text style={styles.duration}>{formatDuration(item.duration)}</Text>
        </View>
      </View>
      
      {item.description && (
        <Text style={styles.serviceDescription} numberOfLines={2}>
          {item.description}
        </Text>
      )}
      
      <View style={styles.serviceFooter}>
        {item.category && (
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        )}
        <View style={[styles.statusBadge, { backgroundColor: item.isActive ? COLORS.success : COLORS.error }]}>
          <Text style={styles.statusText}>
            {item.isActive ? 'Disponible' : 'No disponible'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No hay servicios</Text>
      <Text style={styles.emptyStateText}>
        {searchQuery 
          ? 'No se encontraron servicios con ese criterio de búsqueda'
          : user?.role === 'OWNER' 
            ? 'Crea tu primer servicio para comenzar'
            : 'Aún no hay servicios disponibles'
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar servicios..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor={COLORS.gray[500]}
        />
        
        {user?.role === 'OWNER' && selectedBusiness && (
          <TouchableOpacity style={styles.addButton} onPress={handleCreateService}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={services}
        renderItem={renderServiceItem}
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
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.borderRadius.md,
    paddingHorizontal: SIZES.spacing.md,
    fontSize: SIZES.fontSize.md,
    backgroundColor: COLORS.gray[50],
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
  serviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    marginBottom: SIZES.spacing.md,
    ...SIZES.shadow.sm,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.spacing.sm,
  },
  serviceInfo: {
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
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SIZES.spacing.xs,
  },
  duration: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
  },
  serviceDescription: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    marginBottom: SIZES.spacing.sm,
    lineHeight: 20,
  },
  serviceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SIZES.spacing.sm,
    paddingVertical: SIZES.spacing.xs,
    borderRadius: SIZES.borderRadius.sm,
  },
  categoryText: {
    fontSize: SIZES.fontSize.xs,
    color: COLORS.primary,
    fontWeight: '600',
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
