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
    const existingItem = this.#items.find(i => i.id === item.id);
    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.#items.push(item);
    }
  }

  // Removes an item completely (by ID)
  removeItem(itemId: number) {
    this.#items = this.#items.filter(item => item.id !== itemId);
  }

  // Returns the total price (price * quantity for all items)
  getTotal() {
    return this.#items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Applies a discount (e.g., 10% off) and returns new total
  applyDiscount(discountPercent: number) {
    const total = this.getTotal();
    const discountAmount = total * (discountPercent / 100);
    return total - discountAmount;
  }

  // Clears the cart
  clear() {
    this.#items = [];
  }
}