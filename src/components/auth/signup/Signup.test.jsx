import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Signup from './Signup';
const mockSignUp = jest.fn().mockResolvedValue({});
jest.mock('../../../context/UserAuthContext', () => ({ useUserAuth: () => ({ signUp: mockSignUp }) }));
test('registration sends the entered password to Firebase', async () => {
    render(<MemoryRouter><Signup /></MemoryRouter>);
    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {target: {value: 'Test User'}});
    fireEvent.change(screen.getByPlaceholderText('Enter email address'), {target: {value: 'test@example.com'}});
    fireEvent.change(screen.getByPlaceholderText('Enter password'), {target: {value: 'test-password'}});
    fireEvent.change(screen.getByPlaceholderText('Confirm password'), {target: {value: 'test-password'}});
    fireEvent.click(screen.getByRole('button', { name: 'Signup' }));
    await waitFor(() => expect(mockSignUp).toHaveBeenCalledWith('Test User', 'test@example.com', 'test-password'));
});
