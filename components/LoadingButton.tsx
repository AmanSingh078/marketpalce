import React, { ButtonHTMLAttributes } from 'react';
import Link from 'next/link';
import LoadingSpinner from './LoadingSpinner';

interface LoadingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  loadingText?: string;
  spinnerSize?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string; // For navigation
  external?: boolean; // To differentiate between internal and external links
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  children,
  isLoading = false,
  loadingText = '',
  spinnerSize = 'md',
  variant = 'primary',
  size = 'md',
  disabled,
  className = '',
  href,
  external = false,
  onClick,
  ...props
}) => {
  // Define variant styles
  const variantStyles = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    outline: 'border border-indigo-600 text-indigo-600 hover:bg-indigo-50',
    ghost: 'text-gray-700 hover:bg-gray-100'
  };

  // Define size styles
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  const btnDisabled = disabled || isLoading;

  // Handle click with loading state
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (btnDisabled) {
      e.preventDefault();
      return;
    }
    
    if (onClick) {
      onClick(e);
    }
  };

  // If href is provided, we render a Link component
  if (href) {
    if (external) {
      // External link
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          <button
            {...props}
            onClick={handleClick}
            disabled={btnDisabled}
            className={`
              inline-flex items-center justify-center rounded-lg font-medium transition-colors
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
              disabled:opacity-50 disabled:pointer-events-none
              ${variantStyles[variant]}
              ${sizeStyles[size]}
              ${className}
            `}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size={spinnerSize} className="mr-2" />
                {loadingText || 'Loading...'}
              </>
            ) : (
              children
            )}
          </button>
        </a>
      );
    } else {
      // Internal link with Next.js Link - render as anchor element styled as button
      return (
        <Link
          href={href}
          className={`
            inline-flex items-center justify-center rounded-lg font-medium transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
            disabled:opacity-50 disabled:pointer-events-none
            ${variantStyles[variant]}
            ${sizeStyles[size]}
            ${className}
            ${btnDisabled ? 'opacity-50 pointer-events-none' : ''}
          `}
          onClick={(e) => {
            if (btnDisabled) {
              e.preventDefault();
              return;
            }
            if (onClick) {
              onClick(e as any); // Type assertion to handle React.MouseEvent vs MouseEvent
            }
          }}
        >
          {isLoading ? (
            <>
              <LoadingSpinner size={spinnerSize} className="mr-2" />
              {loadingText || 'Loading...'}
            </>
          ) : (
            children
          )}
        </Link>
      );
    }
  } else {
    // Regular button
    return (
      <button
        {...props}
        onClick={handleClick}
        disabled={btnDisabled}
        className={`
          inline-flex items-center justify-center rounded-lg font-medium transition-colors
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
          disabled:opacity-50 disabled:pointer-events-none
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
      >
        {isLoading ? (
          <>
            <LoadingSpinner size={spinnerSize} className="mr-2" />
            {loadingText || 'Loading...'}
          </>
        ) : (
          children
        )}
      </button>
    );
  }
};

export default LoadingButton;