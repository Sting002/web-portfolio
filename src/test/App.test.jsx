import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Header from '../components/Header';

describe('portfolio application', () => {
  it('renders the primary navigation', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: 'Achievements' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Qualification' })).toBeInTheDocument();
  });
});
