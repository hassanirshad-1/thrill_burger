import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    const success = await login(email, password);
    if (success) {
      // If we came from a checkout/rewards screen that required auth, navigation might be different
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigation.navigate('HomeTab');
      }
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Image
          source={require('../../../assets/images/logo.jpg')}
          style={styles.logo}
          contentFit="contain"
        />
        <Text style={styles.welcomeText}>Welcome back! Sign in to keep it Trill.</Text>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="your@email.com"
            placeholderTextColor={COLORS.textMuted}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={[styles.input, { flex: 1, borderBottomWidth: 0, paddingVertical: 0 }]}
              placeholder="Enter your password"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={styles.eyeIcon}>{showPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        <TrillButton
          title="Sign In"
          variant="primary"
          size="large"
          onPress={handleLogin}
          loading={isLoading}
        />

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialEmoji}>🔵</Text>
            <Text style={styles.socialLabel}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialEmoji}>🍎</Text>
            <Text style={styles.socialLabel}>Apple</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backBtn: { padding: SPACING.md, paddingTop: SPACING.xl },
  backText: { fontSize: FONT_SIZES.body, color: COLORS.primary, fontWeight: '600' },
  content: { flex: 1, paddingHorizontal: SPACING.lg, paddingTop: SPACING.md },
  logo: { width: 200, height: 100, alignSelf: 'center', marginBottom: SPACING.md },
  welcomeText: { fontSize: FONT_SIZES.body, color: COLORS.textSecondary, marginBottom: SPACING.lg, textAlign: 'center' },
  errorBox: { backgroundColor: COLORS.error + '20', padding: SPACING.md, borderRadius: RADII.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.error + '30' },
  errorText: { color: COLORS.error, fontSize: FONT_SIZES.bodySmall, fontWeight: '600' },
  inputGroup: { marginBottom: SPACING.md },
  inputLabel: { fontSize: FONT_SIZES.bodySmall, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.xs },
  input: { backgroundColor: COLORS.surface, borderRadius: RADII.md, paddingHorizontal: SPACING.md, paddingVertical: SPACING.md, fontSize: FONT_SIZES.body, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.cardBorder },
  passwordRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.cardBorder, paddingRight: SPACING.md, height: 50 },
  eyeIcon: { fontSize: 20 },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: SPACING.lg },
  forgotText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.primary, fontWeight: '600' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, marginVertical: SPACING.lg },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.cardBorder },
  dividerText: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted },
  socialRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.lg },
  socialBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: SPACING.sm, backgroundColor: COLORS.surface, paddingVertical: SPACING.md, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.cardBorder },
  socialEmoji: { fontSize: 20 },
  socialLabel: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textPrimary, fontWeight: '600' },
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 'auto', paddingBottom: SPACING.xl },
  signupText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textMuted },
  signupLink: { fontSize: FONT_SIZES.bodySmall, color: COLORS.primary, fontWeight: '700' },
});
