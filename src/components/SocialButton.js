// src/components/SocialButton.js
import React from 'react';

function SocialButton({ href, className, title, icon: Icon }) {
  if (!href || !Icon) return null;

  return (
    <a
      href={href}
      className={`button social ${className}`}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
    >
      <Icon />
    </a>
  );
}

export default SocialButton;
