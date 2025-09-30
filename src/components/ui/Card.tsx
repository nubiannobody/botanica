import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  bordered?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  bordered = true,
}) => {
  const baseStyles = "bg-white rounded-lg overflow-hidden";
  const hoverStyles = hoverable ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : "";
  const borderStyles = bordered ? "border border-gray-100" : "";
  const shadowStyles = "shadow-soft";
  
  return (
    <div className={`${baseStyles} ${hoverStyles} ${borderStyles} ${shadowStyles} ${className}`}>
      {children}
    </div>
  );
};

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const CardImage: React.FC<CardImageProps> = ({ src, alt, className = '' }) => (
  <div className={`w-full overflow-hidden ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover transition-all duration-500 hover:scale-105" />
  </div>
);

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({ children, className = '' }) => (
  <h3 className={`font-serif text-xl font-semibold text-earth-800 mb-2 ${className}`}>
    {children}
  </h3>
);

interface CardSubtitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardSubtitle: React.FC<CardSubtitleProps> = ({ children, className = '' }) => (
  <h4 className={`text-sm text-earth-500 italic mb-3 ${className}`}>
    {children}
  </h4>
);

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooter: React.FC<CardFooterProps> = ({ children, className = '' }) => (
  <div className={`px-6 py-4 bg-gray-50 ${className}`}>
    {children}
  </div>
);

export default Card;