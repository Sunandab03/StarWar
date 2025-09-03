// src/utils/formatDate.js

export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '';

  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  const formatOptions = { ...defaultOptions, ...options };

  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', formatOptions);
  } catch (error) {
    console.error('Invalid date:', dateString);
    return '';
  }
};
