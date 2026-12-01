import React from 'react';

export default function Illustration({ name, className = '' }) {
  return <img className={`illustration ${className}`} src={`${process.env.PUBLIC_URL}/illustrations/${name}.webp`} alt="" aria-hidden="true" width="256" height="256" loading="lazy" decoding="async" />;
}
