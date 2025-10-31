// Card component props interface
export interface CardProps {
  title: string;
  description?: string;
  imageUrl: string;
  price: number;
  rating: number;
  location: string;
  onButtonClick?: () => void;
  buttonText?: string;
}

// Button component props interface
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

// Property interface for listing items
export interface Property {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  rating: number;
  location: string;
  amenities?: string[];
}