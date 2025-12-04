import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import { loginUser, signupUser } from "../services/authService";
import { fetchIndianStates } from "../services/stateService";

export default function AuthScreen() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [indianStates, setIndianStates] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    state: "",
    password: "",
  });

  // Fetch states on component mount
  useEffect(() => {
    const loadStates = async () => {
      const states = await fetchIndianStates();
      setIndianStates(states);
    };
    loadStates();
  }, []);

  const handleInputChange = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSendOtp = async () => {
    // Validate all signup fields
    if (!formData.phoneNumber.trim() || !formData.fullName.trim() || !formData.state.trim() || !formData.password.trim()) {
      Alert.alert("Validation Error", "All fields are required for signup");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Replace with actual API call
      const response = await fetch('YOUR_API_URL/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: formData.phoneNumber }),
      });

      const data = await response.json();

      if (data.success) {
        setErrorMessage("");
        // Pass all signup data to OTP screen
        router.push({
          pathname: '/otp-verification',
          params: { 
            phoneNumber: formData.phoneNumber,
            fullName: formData.fullName,
            state: formData.state,
            password: formData.password,
          },
        });
      } else {
        const errorMsg = data.error || "Failed to send OTP";
        setErrorMessage(errorMsg);
        Alert.alert("Error", errorMsg);
      }
    } catch (error) {
      const errorMsg = "Failed to send OTP. Please try again.";
      setErrorMessage(errorMsg);
      Alert.alert("Error", errorMsg);
      console.error('Send OTP error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    // Client-side validation
    if (!formData.phoneNumber.trim() || !formData.password.trim()) {
      Alert.alert("Validation Error", "Phone number and password are required");
      return;
    }

    if (!isLogin && (!formData.fullName.trim() || !formData.state.trim())) {
      Alert.alert("Validation Error", "All fields are required for signup");
      return;
    }

    setIsLoading(true);

    try {
      let response;
      
      if (isLogin) {
        // Login API call
        response = await loginUser({
          phoneNumber: formData.phoneNumber,
          password: formData.password,
        });
      } else {
        // Signup API call
        response = await signupUser({
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          state: formData.state,
          password: formData.password,
        });
      }

      if (response.success && response.data) {
        // Store token (you can use AsyncStorage or SecureStore here)
        // await AsyncStorage.setItem('authToken', response.data.token);
        
        setErrorMessage("");
        // Redirect immediately to dashboard
        router.replace("/(tabs)/dashboard");
      } else {
        const errorMsg = response.error || "Something went wrong";
        setErrorMessage(errorMsg);
        Alert.alert("Login Failed", errorMsg);
      }
    } catch (error) {
      const errorMsg = "An unexpected error occurred";
      setErrorMessage(errorMsg);
      Alert.alert("Error", errorMsg);
      console.error("Auth error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin((s) => !s);
    setErrorMessage("");
    setFormData({ fullName: "", phoneNumber: "", state: "", password: "" });
  };

  return (
    <LinearGradient
      colors={['#FAF3E0', '#DFF2D8']}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.header}>{isLogin ? "Welcome Back" : "Join AgriFusion"}</Text>
            <Text style={styles.sub}>{isLogin ? "Sign in to your account" : "Create your account to get started"}</Text>

            {!isLogin && (
              <View style={styles.field}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  value={formData.fullName}
                  onChangeText={(t) => handleInputChange("fullName", t)}
                  placeholder="Enter your full name"
                  style={styles.input}
                />
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                value={formData.phoneNumber}
                onChangeText={(t) => handleInputChange("phoneNumber", t)}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
                style={styles.input}
              />
            </View>

            {!isLogin && (
              <View style={styles.field}>
                <Text style={styles.label}>State</Text>
                <TextInput
                  value={formData.state}
                  onChangeText={(t) => handleInputChange("state", t)}
                  placeholder="Type or pick state"
                  style={styles.input}
                />
                <Text style={styles.hint}>Example: {indianStates[0]}</Text>
              </View>
            )}

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.row}>
                <TextInput
                  value={formData.password}
                  onChangeText={(t) => handleInputChange("password", t)}
                  placeholder="Enter your password"
                  secureTextEntry={!showPassword}
                  style={[styles.input, { flex: 1 }]}
                />
                <TouchableOpacity style={styles.eye} onPress={() => setShowPassword((s) => !s)}>
                  <Text>{showPassword ? "Hide" : "Show"}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {isLogin && (
              <TouchableOpacity style={styles.textButton}>
                <Text style={styles.textButtonText}>Forgot Password?</Text>
              </TouchableOpacity>
            )}

            {errorMessage ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[
                styles.submit, 
                ((!formData.phoneNumber.trim() || !formData.password.trim()) || isLoading) && styles.disabled
              ]}
              onPress={isLogin ? handleSubmit : handleSendOtp}
              disabled={!formData.phoneNumber.trim() || !formData.password.trim() || isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitText}>
                  {isLogin ? "Login" : "Continue to Verify"}
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleText}>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
              </Text>
              <TouchableOpacity onPress={toggleAuthMode}>
                <Text style={styles.toggleAction}>{isLogin ? "Sign Up" : "Login"}</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.foot}>By {isLogin ? "signing in" : "signing up"}, you agree to our Terms and Privacy Policy</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: { 
    flex: 1, 
    backgroundColor: 'transparent',
  },
  container: { flexGrow: 1, justifyContent: "center", padding: 24 },
  card: { 
    backgroundColor: "rgba(255,255,255,0.95)", 
    borderRadius: 16, 
    padding: 24, 
    borderWidth: 2,
    borderColor: "#D1FAE5",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  header: { 
    fontSize: 26, 
    fontWeight: "800", 
    color: "#166534", 
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  sub: { 
    color: "#6B7280", 
    textAlign: "center", 
    marginBottom: 24,
    fontSize: 15,
    fontWeight: "500",
  },
  field: { marginBottom: 16 },
  label: { 
    color: "#166534", 
    marginBottom: 8,
    fontSize: 15,
    fontWeight: "700",
  },
  input: { 
    height: 50, 
    backgroundColor: "#fff", 
    borderRadius: 12, 
    paddingHorizontal: 16, 
    borderWidth: 2, 
    borderColor: "#D1FAE5",
    fontSize: 15,
    color: "#111827",
  },
  hint: { 
    color: "#9CA3AF", 
    fontSize: 13, 
    marginTop: 6,
    fontWeight: "500",
  },
  row: { flexDirection: "row", alignItems: "center" },
  eye: { 
    padding: 10, 
    marginLeft: 8,
    backgroundColor: "#ECFDF5",
    borderRadius: 8,
  },
  textButton: { 
    alignSelf: "flex-end", 
    marginBottom: 8,
    marginTop: 4,
  },
  textButtonText: { 
    color: "#10B981",
    fontSize: 14,
    fontWeight: "700",
  },
  errorBox: { 
    backgroundColor: "#FEE2E2", 
    borderRadius: 12, 
    padding: 14, 
    marginBottom: 16, 
    borderWidth: 2, 
    borderColor: "#FCA5A5",
  },
  errorText: { 
    color: "#DC2626", 
    fontSize: 14, 
    textAlign: "center",
    fontWeight: "600",
  },
  submit: { 
    backgroundColor: "#10B981", 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: "center", 
    marginTop: 16,
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitText: { 
    color: "#fff", 
    fontWeight: "800",
    fontSize: 17,
    letterSpacing: 0.3,
  },
  disabled: { 
    backgroundColor: "#9FC9A5",
    shadowOpacity: 0,
    elevation: 0,
  },
  toggleRow: { 
    flexDirection: "row", 
    justifyContent: "center", 
    alignItems: "center", 
    marginTop: 24,
  },
  toggleText: { 
    color: "#6B7280",
    fontSize: 14,
    fontWeight: "500",
  },
  toggleAction: { 
    color: "#10B981", 
    marginLeft: 4, 
    fontWeight: "800",
    fontSize: 14,
  },
  foot: { 
    textAlign: "center", 
    color: "#9CA3AF", 
    fontSize: 12, 
    marginTop: 32,
    lineHeight: 18,
    fontWeight: "500",
  },
});