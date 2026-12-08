import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { Provider } from 'react-redux';
import store from '../src/store';
import ProductList from '../src/ProductList';
import App from '../src/App';

describe('Renderizado', () => {
  it('la lista de productos se dibuja con el carrito vacío', () => {
    const html = renderToString(
      <Provider store={store}><ProductList onHomeClick={() => {}} /></Provider>
    );
    expect(html).toContain('Snake Plant');
    expect(html).toContain('Add to Cart');
  });

  it('la aplicación completa se dibuja', () => {
    const html = renderToString(<Provider store={store}><App /></Provider>);
    expect(html).toContain('Welcome To Paradise Nursery');
  });
});
