export type OrderStatus = 'New' | 'Processing' | 'Ready' | 'Completed';

export interface Shop {
  id: string; // unique shop identifier / upload slug
  name: string;
  owner: string;
  email: string;
  phone: string;
  address: string;
  area: string;
  initials: string;
  plan: 'Free' | 'Pro' | 'Business';
  createdAt: number;
}

export interface User {
  id: string;
  shopId: string;
  name: string;
  email: string;
  passHash: string;
}

export interface FileExtension { at: number; by: string; }

export interface FileMeta {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: number;
  expiresAt: number;
  deleted: boolean;
  extensions: FileExtension[];
}

export interface Customer {
  id: string; // secure random device identifier (UUID)
  shopId: string;
  number: string; // e.g. "0001" — unique per shop
  firstSeen: number;
  lastSeen: number;
  orders: number;
}

export interface Order {
  id: string;
  shopId: string;
  orderNo: string; // e.g. "AJ-1001" — separate from customer number
  customerId: string;
  customerNumber: string;
  status: OrderStatus;
  note: string;
  createdAt: number;
  files: FileMeta[];
}

export interface Activity { id: string; shopId: string; text: string; at: number; }

export interface DB {
  shops: Shop[]; users: User[]; customers: Customer[]; orders: Order[]; activity: Activity[];
  seq: Record<string, number>; // per-shop counters: customer, order
}
