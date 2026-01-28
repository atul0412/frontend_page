"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import Toast, { ToastProps } from './Toast';

interface ToastContextType {
    showToast: (message: string, type?: 'success' | 'error' | 'info', duration?: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Array<ToastProps & { id: number }>>([]);

    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success', duration = 3000) => {
        const id = Date.now();
        const newToast = {
            id,
            message,
            type,
            duration,
            onClose: () => {
                setToasts(prev => prev.filter(toast => toast.id !== id));
            }
        };

        setToasts(prev => [...prev, newToast]);
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toasts.map(toast => (
                <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    duration={toast.duration}
                    onClose={toast.onClose}
                />
            ))}
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};