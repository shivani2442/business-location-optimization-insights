import { render, screen, fireEvent } from '@testing-library/react';
import DataCollection from './DataCollection';
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({ useNavigate: () => mockNavigate }));
test('selected restaurant and multiple areas survive URL encoding', () => {
    render(<DataCollection setOnPage={jest.fn()} />);
    fireEvent.click(screen.getByText('restaurant'));
    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], {target:{value:'Bar/Pub'}});
    fireEvent.change(selects[1], {target:{value:'15_20Cr'}});
    fireEvent.change(selects[2], {target:{value:'Juhu'}});
    fireEvent.change(selects[2], {target:{value:'Vile_Parle'}});
    fireEvent.click(screen.getByText('Continue'));
    const url = new URL(mockNavigate.mock.calls[0][0], 'http://localhost');
    expect(url.searchParams.get('typeRest')).toBe('Bar/Pub');
    expect(url.searchParams.get('budget')).toBe('15_20Cr');
    expect(url.searchParams.get('locations').split(' ')).toEqual(['Juhu','Vile_Parle']);
});
