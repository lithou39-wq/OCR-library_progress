
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface HistoryRecord {
  id: number;           // 确认后端是否返回了 id，如果没返回，record.id 会导致 key 报错
  createTime: string;   // 必须和 JSON 中的 "createTime" 一致
  username: string;
  title: string;
  status: boolean;
  changeQuantity: number; // 检查这里！
  alterval: number;
}

export interface BookInfo {
  title: string;
  author: string;
  publisher: string;
  price?: number;
  quantity?: number;
  username?: string;
  status?: boolean;
  changeQuantity?: number;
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
