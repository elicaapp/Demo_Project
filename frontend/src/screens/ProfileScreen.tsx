import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { AuthService } from '../services/auth.service';
import { COLORS } from '../constants/colors';
import { SIZES } from '../constants/sizes';

interface ProfileScreenProps {
  navigation: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, updateUser, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      setIsLoading(true);
      const response = await AuthService.getProfile();
      
      if (response.success && response.data) {
        updateUser(response.data);
        setIsEditing(false);
        Alert.alert('Éxito', 'Perfil actualizado correctamente');
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el perfil');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
    });
    setIsEditing(false);
  };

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

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case 'OWNER': return 'Dueño de Negocio';
      case 'EMPLOYEE': return 'Empleado';
      case 'CLIENT': return 'Cliente';
      default: return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'OWNER': return COLORS.primary;
      case 'EMPLOYEE': return COLORS.secondary;
      case 'CLIENT': return COLORS.info;
      default: return COLORS.gray[500];
    }
  };

  const renderProfileSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Información Personal</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={formData.firstName}
            onChangeText={(value) => handleInputChange('firstName', value)}
            placeholder="Tu nombre"
          />
        ) : (
          <Text style={styles.value}>{user?.firstName}</Text>
        )}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Apellido</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={formData.lastName}
            onChangeText={(value) => handleInputChange('lastName', value)}
            placeholder="Tu apellido"
          />
        ) : (
          <Text style={styles.value}>{user?.lastName}</Text>
        )}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            placeholder="tu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        ) : (
          <Text style={styles.value}>{user?.email}</Text>
        )}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Teléfono</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={formData.phone}
            onChangeText={(value) => handleInputChange('phone', value)}
            placeholder="+34 123 456 789"
            keyboardType="phone-pad"
          />
        ) : (
          <Text style={styles.value}>{user?.phone || 'No especificado'}</Text>
        )}
      </View>
    </View>
  );

  const renderAccountSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Información de Cuenta</Text>
      
      <View style={styles.infoRow}>
        <Text style={styles.label}>Tipo de Usuario</Text>
        <View style={[styles.roleBadge, { backgroundColor: getRoleColor(user?.role || '') }]}>
          <Text style={styles.roleText}>{getRoleDisplayName(user?.role || '')}</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Estado</Text>
        <View style={[styles.statusBadge, { backgroundColor: user?.isActive ? COLORS.success : COLORS.error }]}>
          <Text style={styles.statusText}>
            {user?.isActive ? 'Activo' : 'Inactivo'}
          </Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>Miembro desde</Text>
        <Text style={styles.value}>
          {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('es-ES') : 'N/A'}
        </Text>
      </View>
    </View>
  );

  const renderActionsSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Acciones</Text>
      
      {!isEditing ? (
        <TouchableOpacity style={styles.actionButton} onPress={() => setIsEditing(true)}>
          <Text style={styles.actionButtonText}>Editar Perfil</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.editActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.saveButton]}
            onPress={handleSave}
            disabled={isLoading}
          >
            <Text style={styles.actionButtonText}>
              {isLoading ? 'Guardando...' : 'Guardar'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.cancelButton]}
            onPress={handleCancel}
          >
            <Text style={styles.actionButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={[styles.actionButton, styles.logoutButton]} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>Error: Usuario no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {user.firstName.charAt(0)}{user.lastName.charAt(0)}
          </Text>
        </View>
        <Text style={styles.userName}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      {renderProfileSection()}
      {renderAccountSection()}
      {renderActionsSection()}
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
    padding: SIZES.spacing.xl,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing.md,
  },
  avatarText: {
    fontSize: SIZES.fontSize.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  userName: {
    fontSize: SIZES.fontSize.xl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.spacing.xs,
  },
  userEmail: {
    fontSize: SIZES.fontSize.md,
    color: COLORS.white,
    opacity: 0.9,
  },
  section: {
    backgroundColor: COLORS.white,
    margin: SIZES.spacing.md,
    borderRadius: SIZES.borderRadius.lg,
    padding: SIZES.spacing.lg,
    ...SIZES.shadow.sm,
  },
  sectionTitle: {
    fontSize: SIZES.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.lg,
  },
  inputContainer: {
    marginBottom: SIZES.spacing.lg,
  },
  label: {
    fontSize: SIZES.fontSize.sm,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: SIZES.spacing.sm,
  },
  input: {
    height: SIZES.height.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.borderRadius.md,
    paddingHorizontal: SIZES.spacing.md,
    fontSize: SIZES.fontSize.md,
    backgroundColor: COLORS.white,
  },
  value: {
    fontSize: SIZES.fontSize.md,
    color: COLORS.text.primary,
    paddingVertical: SIZES.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.spacing.lg,
  },
  roleBadge: {
    paddingHorizontal: SIZES.spacing.md,
    paddingVertical: SIZES.spacing.sm,
    borderRadius: SIZES.borderRadius.md,
  },
  roleText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.white,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: SIZES.spacing.md,
    paddingVertical: SIZES.spacing.sm,
    borderRadius: SIZES.borderRadius.md,
  },
  statusText: {
    fontSize: SIZES.fontSize.sm,
    color: COLORS.white,
    fontWeight: '600',
  },
  actionButton: {
    height: SIZES.height.button,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SIZES.spacing.md,
    ...SIZES.shadow.sm,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: SIZES.fontSize.md,
    fontWeight: '600',
  },
  editActions: {
    flexDirection: 'row',
    gap: SIZES.spacing.md,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.success,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.gray[500],
  },
  logoutButton: {
    backgroundColor: COLORS.error,
  },
  logoutButtonText: {
    color: COLORS.white,
    fontSize: SIZES.fontSize.md,
    fontWeight: '600',
  },
});
