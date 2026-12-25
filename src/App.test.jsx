// Keep the browser SDK boundary isolated from Node-only transport dependencies.
jest.mock('firebase/auth', () => ({ getAuth: jest.fn(), sendPasswordResetEmail: jest.fn() }));
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import store from './store/configureStore';

test('public pages render without Firebase and navigate to restaurant selection', () => {
    window.scrollTo = jest.fn();
    render(<Provider store={store}><MemoryRouter><App /></MemoryRouter></Provider>);
    expect(screen.getByText('Starting a business?')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', {name: 'Find Ideal Location'}));
    expect(screen.getByText('Type of Business')).toBeTruthy();
    fireEvent.click(screen.getByText('restaurant'));
    expect(screen.getAllByRole('combobox')).toHaveLength(3);
});
