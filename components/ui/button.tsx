import * as React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'link';
    size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-full font-medium transition-transform active:scale-95 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                    {
                        'bg-[#013941] text-white hover:bg-[#002f32]': variant === 'primary',
                        'bg-gray-100 text-gray-900 hover:bg-gray-200': variant === 'secondary',
                        'border-2 border-transparent bg-transparent hover:bg-gray-100': variant === 'ghost',
                        'border-2 border-gray-200 bg-transparent hover:bg-gray-50': variant === 'outline',
                        'text-[#013941] hover:underline p-0 h-auto': variant === 'link',

                        'h-10 px-4 py-2 text-sm': size === 'sm',
                        'h-12 px-6 py-3 text-base': size === 'md',
                        'h-14 px-8 py-4 text-lg': size === 'lg',
                        'h-10 w-10 p-2': size === 'icon',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
