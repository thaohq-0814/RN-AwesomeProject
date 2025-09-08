import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';

import Logo from '../../assets/images/logo.svg';
import Google from '../../assets/images/google.svg';
import Facebook from '../../assets/images/facebook.svg';
import CheckBox from '@react-native-community/checkbox';

const LoginScreen = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Logo height={18} />
        <Text style={styles.headerTitle}>Sign in to your{'\n'}Account</Text>
        <View style={styles.headerSignUpRow}>
          <Text style={styles.headerSignUpTitle}>Don't have an account?</Text>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={styles.headerSignUpLink}> Sign Up</Text>
          </Pressable>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* Email */}
        <Text style={styles.title}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          inputMode="email"
        />

        {/* Password */}
        <Text style={[styles.title, styles.passwordTitle]}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            inputMode="text"
            secureTextEntry={!passwordVisible}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Text style={styles.securityText}>
              {passwordVisible ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Remember Me and Forgot password */}
        <View style={styles.optionRow}>
          <CheckBox
            value={rememberMe}
            onValueChange={() => setRememberMe(!rememberMe)}
            style={styles.checkBox}
            tintColors={{ true: '#1D61E7', false: '#6C7278' }}
          />
          <Text style={styles.title}>Remember me</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity>
            <Text
              style={[styles.title, { color: '#4D81E7', fontWeight: 'bold' }]}
            >
              Forgot password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableHighlight
          onPress={() => {}}
          style={styles.loginButton}
          underlayColor="#0D4CCBFF"
        >
          <View>
            <Text style={styles.loginText}>Login</Text>
          </View>
        </TouchableHighlight>

        {/* Login with */}
        <View style={{ justifyContent: 'center', marginTop: 32 }}>
          <View style={{ backgroundColor: '#EDF1F3', height: 1.5 }} />
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              width: '100%',
            }}
          >
            <Text style={styles.loginWithText}>Or login with</Text>
          </View>
        </View>

        {/* Third party login */}
        <View
          style={{
            marginTop: 32,
            flexDirection: 'row',
          }}
        >
          <Pressable onPress={() => {}} style={{ flex: 1, height: 48 }}>
            <View style={styles.thirdPartyButtonContainer}>
              <Google height={18} />
              <Text style={styles.thirdPartyButtonText}>Google</Text>
            </View>
          </Pressable>
          <View style={{ width: 16 }} />
          <Pressable onPress={() => {}} style={{ flex: 1, height: 48 }}>
            <View style={styles.thirdPartyButtonContainer}>
              <Facebook height={18} />
              <Text style={styles.thirdPartyButtonText}>Facebook</Text>
            </View>
          </Pressable>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          By signing up, you agree to the{' '}
          <Text style={styles.footerTextBold}>Terms of Service</Text> and{'\n'}
          <Text style={styles.footerTextBold}>Data Processing Agreement</Text>
        </Text>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 38,
    backgroundColor: '#0D0D1B',
  },
  headerTitle: {
    color: '#FFF',
    marginTop: 32,
    fontSize: 32,
    fontWeight: 'bold',
  },
  headerSignUpRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 12,
  },
  headerSignUpTitle: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'medium',
  },
  headerSignUpLink: {
    marginLeft: 4,
    color: '#4D81E7',
    fontSize: 12,
    fontWeight: 'medium',
    textDecorationLine: 'underline',
  },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  title: {
    fontSize: 12,
    fontWeight: 'medium',
  },
  input: {
    borderColor: '#EDF1F3',
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 8,
    paddingHorizontal: 8,
    height: 46,
  },
  passwordInput: {
    flex: 1,
  },
  securityText: {
    paddingHorizontal: 4,
    height: '100%',
    fontSize: 12,
    color: '#1A1C1E',
    fontWeight: 'medium',
    textAlignVertical: 'center',
  },
  passwordContainer: {
    marginTop: 8,
    flexDirection: 'row',
    borderColor: '#EDF1F3',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
    height: 46,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBox: {
    transform: [{ scale: 0.8 }],
  },
  loginButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#1D61E7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  loginText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  loginWithText: {
    color: '#6C7278',
    fontSize: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
  },
  thirdPartyButtonContainer: {
    flexDirection: 'row',
    borderColor: '#EFF0F6',
    borderWidth: 1.5,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  thirdPartyButtonText: {
    color: '#1A1C1E',
    fontWeight: 'bold',
    marginLeft: 10,
  },
  footer: {
    padding: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#6C7278',
    textAlign: 'center',
  },
  footerTextBold: {
    fontWeight: 'bold',
    color: '#111827',
  },
  passwordTitle: { marginTop: 16 },
});
