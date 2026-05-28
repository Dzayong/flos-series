'use client';

import { useState, useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

type Listener = (toasts: ToastItem[]) => void;

let _toasts: ToastItem[] = [];
const _listeners: Set<Listener> = new Set();

function notify() {
  _listeners.forEach((l) => l([..._toasts]));
}

export function toast(message: string, type: ToastType = 'info', duration = 3500) {
  const id = Math.random().toString(36).slice(2);
  _toasts = [..._toasts, { id, message, type }];
  notify();
  setTimeout(() => {
    _toasts = _toasts.filter((t) => t.id !== id);
    notify();
  }, duration);
}

export function useToasts(): ToastItem[] {
  const [items, setItems] = useState<ToastItem[]>(_toasts);
  useEffect(() => {
    setItems([..._toasts]);
    _listeners.add(setItems);
    return () => { _listeners.delete(setItems); };
  }, []);
  return items;
}
