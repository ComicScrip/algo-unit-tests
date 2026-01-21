interface Item {
  id: number
  name: string
  price: number
  quantity: number
}

export class Cart {
  #items: Item[]

  get items() {
    return this.#items
  }

  // initilializes an empty cart
  constructor() {
    this.#items = [];
  }

  // Adds an item or updates quantity if it exists
  addItem(item: Item) {
    // TODO
  }

  // Removes an item completely (by ID)
  removeItem(itemId: number) {
    // TODO
  }

  // Returns the total price (price * quantity for all items)
  getTotal() {
    // TODO
  }

  // Applies a discount (e.g., 10% off) and returns new total
  applyDiscount(discountPercent: number) {
    // TODO
  }

  // Clears the cart
  clear() {
    // TODO
  }
}