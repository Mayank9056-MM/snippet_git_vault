export interface SignUpFormData {
  display_name: string;
  email: string;
  password: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface AuthError {
  message: string;
}