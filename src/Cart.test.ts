import { Cart } from './Cart';

describe('constructor', () => {
  it('initilializes an empty cart', () => {
    const cart = new Cart()
    expect(cart.items).toEqual([])
  })
})

// TODO write tests for other methods of the Cart class