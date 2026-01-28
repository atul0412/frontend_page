"use client";

import React from 'react';

interface ErrorMessageProps {
    title?: string;
    message: string;
    onRetry?: () => void;
    retryText?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
    title = 'Something went wrong',
    message,
    onRetry,
    retryText = 'Try Again'
}) => {
    return (
        <div className="flex flex-col items-center gap-4 text-center max-w-md mx-auto">
            <div className="text-red-500 text-6xl">⚠️</div>
            <h2 className="text-2xl font-bold text-black dark:text-zinc-50">{title}</h2>
            <p className="text-zinc-600 dark:text-zinc-400">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    {retryText}
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;