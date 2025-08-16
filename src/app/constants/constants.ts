export type UserRole = 'simple' | 'advanced' | 'admin';

export interface User {
  _id: string;
  login: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
}

export interface Product {
  _id: string;
  name: string;
  categoryName: string;
  description: string;
  price: number;
  generalNote: string;
  specialNote: string;
}

export interface LogEntry {
  _id: string;
  user: string;
  operation: string;
  timestamp: string;
}

export const API_USERS = 'http://localhost:3333/api/users';
export const API_CATEGORIES = 'http://localhost:3333/api/categories';
export const API_PRODUCTS = 'http://localhost:3333/api/products';
export const API_LOGS = 'http://localhost:3333/api/logs';
