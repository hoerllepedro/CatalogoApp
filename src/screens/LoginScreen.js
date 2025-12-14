import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../store/store';
import { loginStyles as styles } from '../styles/AppStyles';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dispatch = useDispatch();

  const handleLogin = () => {
    setSubmitted(true);
    
    if (!username || !password) return;

    if (username !== 'admin') {
        setError('Username ou senha inválidos');
        return;
    }

    setError('');
    dispatch(login({ name: username }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBackground}>
        <Text style={styles.headerTitle}>Bem-vindo de volta!</Text>
        <Text style={styles.headerSubtitle}>Insira seus dados para entrar na sua conta.</Text>
      </View>

      <View style={styles.cardContainer}>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Text style={styles.inputLabel}>Username</Text>
        <TextInput
          style={[styles.input, (submitted && !username) && styles.inputErrorBorder]}
          value={username}
          onChangeText={setUsername}
          placeholder=""
        />
        {(submitted && !username) && <Text style={styles.requiredText}>Campo obrigatório</Text>}

        <Text style={styles.inputLabel}>Senha</Text>
        <TextInput
          style={[styles.input, (submitted && !password) && styles.inputErrorBorder]}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder=""
        />
        {(submitted && !password) && <Text style={styles.requiredText}>Campo obrigatório</Text>}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}