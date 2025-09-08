import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import BackIcon from '../../assets/images/back_icon.svg';

const RegisterScreen = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <BackIcon />
        </Pressable>
        <Text style={styles.headerTitle}>Register</Text>
        <View style={styles.headerLoginRow}>
          <Text style={styles.headerLoginTitle}>Already have an account?</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.headerLoginLink}> Log In</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.body}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            width: '100%',
            flex: 1,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>First Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your first name"
              inputMode="text"
            />
          </View>
          <View style={{ width: 16 }} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Last Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your last name"
              inputMode="text"
            />
          </View>
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            inputMode="email"
          />
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Birth of date</Text>
          <TextInput
            style={styles.input}
            placeholder="dd/mm/yyyy"
            inputMode="text"
          />
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Phone number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            inputMode="numeric"
          />
        </View>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password</Text>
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
        </View>

        <TouchableHighlight
          onPress={() => {}}
          style={styles.registerButton}
          underlayColor="#0D4CCBFF"
        >
          <View>
            <Text style={styles.registerText}>Register</Text>
          </View>
        </TouchableHighlight>
      </View>
    </ScrollView>
  );
};

export default RegisterScreen;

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
  headerLoginRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 12,
  },
  headerLoginTitle: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'medium',
  },
  headerLoginLink: {
    marginLeft: 4,
    color: '#4D81E7',
    fontSize: 12,
    fontWeight: 'medium',
    textDecorationLine: 'underline',
  },
  body: {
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
  formContainer: { marginTop: 16 },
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
  registerButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#1D61E7',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  registerText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
