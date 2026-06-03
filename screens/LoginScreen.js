import React, { useState } from 'react';
import {View, Image, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Vibration} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';

const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Ingresa un correo válido')
    .required('El correo es obligatorio'),
  password: Yup.string()
    .min(6, 'Mínimo 6 caracteres')
    .required('La contraseña es obligatoria'),
});
 
const LoginCard = ({ navigation }) => {
  const [showPass, setShowPass]         = useState(false);
  const [focusedField, setFocusedField] = useState(null);
 
  const inputStyle = (field, hasError) => ([
    styles.input,
    focusedField === field && styles.inputFocused,
    hasError && styles.inputError,
  ]);
 
  function handleLogin(values) {
    Vibration.vibrate(80);
    Alert.alert('Bienvenido', `Sesión iniciada como:\n${values.email}`);
  }
 
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Iniciar Sesión</Text>
      <Text style={styles.subtitulo}>Ingresa tus credenciales para continuar</Text>
 
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={loginSchema}
        onSubmit={handleLogin}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View>
 
            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput
              style={inputStyle('email', touched.email && errors.email)}
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={(e) => { handleBlur('email')(e); setFocusedField(null); }}
              onFocus={() => setFocusedField('email')}
              placeholder="Correo electrónico"
              placeholderTextColor="#6b7280"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorTexto}>{errors.email}</Text>
            )}
 
            <Text style={styles.label}>Contraseña</Text>
            <View style={styles.passContainer}>
              <TextInput
                style={[inputStyle('password', touched.password && errors.password), styles.passInput]}
                value={values.password}
                onChangeText={handleChange('password')}
                onBlur={(e) => { handleBlur('password')(e); setFocusedField(null); }}
                onFocus={() => setFocusedField('password')}
                placeholder="Contraseña"
                placeholderTextColor="#6b7280"
                secureTextEntry={!showPass}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.ojito}
                onPress={() => setShowPass(!showPass)}
              >
                <Text style={styles.ojitoTexto}>{showPass ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
            
            {touched.password && errors.password && (
              <Text style={styles.errorTexto}>{errors.password}</Text>
            )}
 
            <TouchableOpacity
              style={styles.boton}
              onPress={handleSubmit}
              activeOpacity={0.6}
            >
              <Text style={styles.botonTexto}>Ingresar</Text>
            </TouchableOpacity>
 
          </View>
        )}
      </Formik>
 
      <TouchableOpacity style={styles.link}>
        <Text style={styles.linkTexto}>¿Olvidaste tu contraseña?</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const LoginScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
 
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.formContainer}>
        <LoginCard navigation={navigation} />
      </View>
 
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#1a1a2e',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 180,
    height: 180,
  },
  formContainer: {
    flex: 1,
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 28,
    paddingTop: 32,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#1a1a2e',
    backgroundColor: '#f9fafb',
  },
  inputFocused: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  inputError: {
    borderColor: '#dc2626',
    backgroundColor: '#fef2f2',
  },
  errorTexto: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  passContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passInput: {
    flex: 1,
  },
  ojito: {
    position: 'absolute',
    right: 12,
    padding: 4,
  },
  ojitoTexto: {
    fontSize: 18,
  },
  boton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 28,
  },
  botonTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    alignItems: 'center',
    marginTop: 16,
  },
  linkTexto: {
    color: '#2563eb',
    fontSize: 14,
  },
});
 
export default LoginScreen;
 