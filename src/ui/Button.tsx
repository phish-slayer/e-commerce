import type { ComponentProps } from 'react';

const looks = {
  solid: 'bg-cherry text-white px-6 py-3 rounded-full hover:bg-cherry-deep',
  outline: 'border-2 border-skin px-5 py-2 rounded-full hover:bg-skin hover:text-blossom',
  link: 'underline underline-offset-4 decoration-2 decoration-cherry hover:text-cherry',
};

interface ButtonProps extends ComponentProps<'button'> {
  look?: keyof typeof looks;
}

export function Button({ look = 'solid', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`font-semibold ${looks[look]} ${className}`} {...props} />;
}
