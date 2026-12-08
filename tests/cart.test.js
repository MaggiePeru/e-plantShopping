import { describe, expect, it } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import reducer, {
  addItem, removeItem, updateQuantity, parseCost,
  selectTotalQuantity, selectTotalAmount,
} from '../src/CartSlice';

const aloe = { name: 'Aloe Vera', image: 'a.jpg', cost: '$14' };
const helecho = { name: 'Fern', image: 'f.jpg', cost: '$12.50' };

const tienda = () => configureStore({ reducer: { cart: reducer } });

describe('CartSlice', () => {
  it('agrega un producto con cantidad 1', () => {
    const t = tienda();
    t.dispatch(addItem(aloe));
    expect(t.getState().cart.items).toEqual([{ ...aloe, quantity: 1 }]);
  });

  it('agregar dos veces el mismo producto aumenta la cantidad', () => {
    const t = tienda();
    t.dispatch(addItem(aloe));
    t.dispatch(addItem(aloe));
    expect(t.getState().cart.items).toHaveLength(1);
    expect(t.getState().cart.items[0].quantity).toBe(2);
  });

  it('elimina un producto por nombre', () => {
    const t = tienda();
    t.dispatch(addItem(aloe));
    t.dispatch(addItem(helecho));
    t.dispatch(removeItem('Aloe Vera'));
    expect(t.getState().cart.items.map(i => i.name)).toEqual(['Fern']);
  });

  it('actualiza la cantidad y elimina el producto si baja a 0', () => {
    const t = tienda();
    t.dispatch(addItem(aloe));
    t.dispatch(updateQuantity({ name: 'Aloe Vera', quantity: 5 }));
    expect(t.getState().cart.items[0].quantity).toBe(5);
    t.dispatch(updateQuantity({ name: 'Aloe Vera', quantity: 0 }));
    expect(t.getState().cart.items).toEqual([]);
  });

  it('ignora actualizar un producto que no está en el carrito', () => {
    const t = tienda();
    t.dispatch(updateQuantity({ name: 'Nada', quantity: 3 }));
    expect(t.getState().cart.items).toEqual([]);
  });

  it('calcula cantidad total y monto total', () => {
    const t = tienda();
    t.dispatch(addItem(aloe));
    t.dispatch(addItem(aloe));
    t.dispatch(addItem(helecho));
    expect(selectTotalQuantity(t.getState())).toBe(3);
    expect(selectTotalAmount(t.getState())).toBeCloseTo(40.5);
  });

  it('parseCost entiende el formato "$15"', () => {
    expect(parseCost('$15')).toBe(15);
    expect(parseCost('$12.50')).toBe(12.5);
    expect(parseCost('gratis')).toBe(0);
  });
});
