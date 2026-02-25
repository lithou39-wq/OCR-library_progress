
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface BookInfo {
  title: string;
  author: string;
  publisher: string;
  price?: number;
  quantity?: number;
}

export interface APIResponse<T> {
  code?: number;
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

export enum AppView {
  LOGIN = 'login',
  REGISTER = 'register',
  CHANGE_PASSWORD = 'change_password',
  HOME = 'home',
  ADD_MENU = 'add_menu',
  PHOTO_ADD = 'photo_add',
  PROFILE = 'profile'
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  phone?: string;
  age?: number;
  birthday?: string;
  borrowHistory?: { title: string; date: string }[];
}
