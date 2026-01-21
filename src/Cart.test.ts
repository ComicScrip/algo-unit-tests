import { Cart } from './Cart';

describe('Cart', () => {
  describe('constructor', () => {
    it('initializes an empty cart', () => {
      const cart = new Cart()
      expect(cart.items).toEqual([])
    })
  })

  describe('addItem', () => {
    it('adds a new item to the cart', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }

      cart.addItem(item)

      expect(cart.items).toHaveLength(1)
      expect(cart.items[0]).toEqual(item)
    })

    it('updates quantity when adding an existing item', () => {
      const cart = new Cart()
      const item1 = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      const item2 = { id: 1, name: 'Apple', price: 1.50, quantity: 3 }

      cart.addItem(item1)
      cart.addItem(item2)

      expect(cart.items).toHaveLength(1)
      expect(cart.items[0].quantity).toBe(5)
    })

    it('adds multiple different items', () => {
      const cart = new Cart()
      const apple = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      const banana = { id: 2, name: 'Banana', price: 0.75, quantity: 1 }

      cart.addItem(apple)
      cart.addItem(banana)

      expect(cart.items).toHaveLength(2)
      expect(cart.items).toContain(apple)
      expect(cart.items).toContain(banana)
    })
  })

  describe('removeItem', () => {
    it('removes an existing item from the cart', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      cart.addItem(item)

      cart.removeItem(1)

      expect(cart.items).toHaveLength(0)
    })

    it('does nothing when removing a non-existing item', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      cart.addItem(item)

      cart.removeItem(999)

      expect(cart.items).toHaveLength(1)
      expect(cart.items[0]).toEqual(item)
    })

    it('removes only the specified item when multiple items exist', () => {
      const cart = new Cart()
      const apple = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      const banana = { id: 2, name: 'Banana', price: 0.75, quantity: 1 }
      cart.addItem(apple)
      cart.addItem(banana)

      cart.removeItem(1)

      expect(cart.items).toHaveLength(1)
      expect(cart.items[0]).toEqual(banana)
    })
  })

  describe('getTotal', () => {
    it('returns 0 for an empty cart', () => {
      const cart = new Cart()

      expect(cart.getTotal()).toBe(0)
    })

    it('calculates total for a single item', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      cart.addItem(item)

      expect(cart.getTotal()).toBe(3.00)
    })

    it('calculates total for multiple items', () => {
      const cart = new Cart()
      const apple = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      const banana = { id: 2, name: 'Banana', price: 0.75, quantity: 3 }
      cart.addItem(apple)
      cart.addItem(banana)

      expect(cart.getTotal()).toBe(3.00 + 2.25) // 2 * 1.50 + 3 * 0.75
    })

    it('handles decimal prices correctly', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Item', price: 10.99, quantity: 2 }
      cart.addItem(item)

      expect(cart.getTotal()).toBe(21.98)
    })
  })

  describe('applyDiscount', () => {
    it('applies 10% discount', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 10.00, quantity: 1 }
      cart.addItem(item)

      const discountedTotal = cart.applyDiscount(10)

      expect(discountedTotal).toBe(9.00)
    })

    it('applies 50% discount', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 20.00, quantity: 1 }
      cart.addItem(item)

      const discountedTotal = cart.applyDiscount(50)

      expect(discountedTotal).toBe(10.00)
    })

    it('applies 0% discount (no discount)', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 15.00, quantity: 1 }
      cart.addItem(item)

      const discountedTotal = cart.applyDiscount(0)

      expect(discountedTotal).toBe(15.00)
    })

    it('applies 100% discount (free)', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 25.00, quantity: 1 }
      cart.addItem(item)

      const discountedTotal = cart.applyDiscount(100)

      expect(discountedTotal).toBe(0)
    })

    it('works with decimal discount percentages', () => {
      const cart = new Cart()
      const item = { id: 1, name: 'Apple', price: 100.00, quantity: 1 }
      cart.addItem(item)

      const discountedTotal = cart.applyDiscount(7.5)

      expect(discountedTotal).toBe(92.50)
    })

    it('applies discount to empty cart', () => {
      const cart = new Cart()

      const discountedTotal = cart.applyDiscount(20)

      expect(discountedTotal).toBe(0)
    })
  })

  describe('clear', () => {
    it('clears an empty cart', () => {
      const cart = new Cart()

      cart.clear()

      expect(cart.items).toEqual([])
    })

    it('clears a cart with items', () => {
      const cart = new Cart()
      const apple = { id: 1, name: 'Apple', price: 1.50, quantity: 2 }
      const banana = { id: 2, name: 'Banana', price: 0.75, quantity: 1 }
      cart.addItem(apple)
      cart.addItem(banana)

      cart.clear()

      expect(cart.items).toEqual([])
    })
  })
})