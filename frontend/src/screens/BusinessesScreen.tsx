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
import { Business, BusinessListResponse } from '../types/business.types';

interface BusinessesScreenProps {
  navigation: any;
}

export const BusinessesScreen: React.FC<BusinessesScreenProps> = ({ navigation }) => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadBusinesses();
  }, []);

  const loadBusinesses = async (pageNum: number = 1, search: string = '') => {
    try {
      setIsLoading(pageNum === 1);
      
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: '10',
        ...(search && { search }),
      });

      const response = await apiService.get<BusinessListResponse>(
        `${API_ENDPOINTS.BUSINESSES.LIST}?${params}`
      );

      if (response.success && response.data) {
        if (pageNum === 1) {
          setBusinesses(response.data.businesses);
        } else {
          setBusinesses(prev => [...prev, ...response.data.businesses]);
        }
        setHasMore(response.data.businesses.length === 10);
        setPage(pageNum);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los negocios');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setPage(1);
    loadBusinesses(1, searchQuery);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
    loadBusinesses(1, query);
  };

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      loadBusinesses(page + 1, searchQuery);
    }
  };

  const handleBusinessPress = (business: Business) => {
    navigation.navigate('BusinessDetail', { business });
  };

  const handleCreateBusiness = () => {
    if (user?.role !== 'OWNER') {
      Alert.alert('Error', 'Solo los dueños pueden crear negocios');
      return;
    }
    navigation.navigate('CreateBusiness');
  };

  const renderBusinessItem = ({ item }: { item: Business }) => (
    <TouchableOpacity
      style={styles.businessCard}
      onPress={() => handleBusinessPress(item)}
    >
      <View style={styles.businessHeader}>
        <View style={styles.businessInfo}>
          <Text style={styles.businessName}>{item.name}</Text>
          <Text style={styles.businessAddress}>{item.address}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: item.isActive ? COLORS.success : COLORS.error }]}>
          <Text style={styles.statusText}>
            {item.isActive ? 'Activo' : 'Inactivo'}
          </Text>
        </View>
      </View>
      
      {item.description && (
        <Text style={styles.businessDescription} numberOfLines={2}>
          {item.description}
        </Text>
      )}
      
      <View style={styles.businessFooter}>
        <Text style={styles.businessPhone}>📞 {item.phone}</Text>
        <Text style={styles.businessEmail}>✉️ {item.email}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No hay negocios</Text>
      <Text style={styles.emptyStateText}>
        {searchQuery 
          ? 'No se encontraron negocios con ese criterio de búsqueda'
          : 'Aún no hay negocios registrados'
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar negocios..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor={COLORS.gray[500]}
        />
        
        {user?.role === 'OWNER' && (
          <TouchableOpacity style={styles.addButton} onPress={handleCreateBusiness}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={businesses}
        renderItem={renderBusinessItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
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
  businessCard: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    marginBottom: SIZES.spacing.md,
    ...SIZES.shadow.sm,
  },
  businessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.spacing.sm,
  },
  businessInfo: {
    flex: 1,
  },
  businessName: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.xs,
  },
  businessAddress: {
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
  businessDescription: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
    marginBottom: SIZES.spacing.sm,
    lineHeight: 20,
  },
  businessFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  businessPhone: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
  },
  businessEmail: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.text.secondary,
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
