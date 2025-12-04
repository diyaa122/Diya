// Authentication API Service

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

export interface LoginRequest {
  phoneNumber: string;
  password: string;
}

export interface SignupRequest {
  fullName: string;
  phoneNumber: string;
  state: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    userId: string;
    token: string;
    user: {
      fullName: string;
      phoneNumber: string;
      state?: string;
    };
  };
  error?: string;
}

/**
 * Login user with phone number and password
 */
export const loginUser = async (credentials: LoginRequest): Promise<AuthResponse> => {
  // Mock login: Hardcoded credentials for testing (remove in production)
  if (credentials.phoneNumber === '9876543210' && credentials.password === 'sihadmin') {
    return {
      success: true,
      data: {
        userId: 'mock-admin-123',
        token: 'mock-token-xyz',
        user: {
          fullName: 'Admin User',
          phoneNumber: '9876543210',
          state: 'Maharashtra',
        },
      },
    };
  }

  // For mock mode: Return error if credentials don't match
  // Remove this block when API is ready
  if (credentials.phoneNumber !== '9876543210' || credentials.password !== 'sihadmin') {
    return {
      success: false,
      error: 'Invalid phone number or password',
    };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Login failed',
      };
    }

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error. Please try again.',
    };
  }
};

/**
 * Register new user
 */
export const signupUser = async (userData: SignupRequest): Promise<AuthResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Signup failed',
      };
    }

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error('Signup error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error. Please try again.',
    };
  }
};
