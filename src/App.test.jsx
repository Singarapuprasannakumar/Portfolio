import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
    it('renders without crashing', () => {
        render(<App />);
        // Check if the Navbar is present (using a text that should be there)
        // Or check if a main section exists
        const mainElement = screen.getByRole('main');
        expect(mainElement).toBeInTheDocument();
    });
});
