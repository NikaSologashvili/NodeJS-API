/**
 * Product Model
 * 
 * Represents a product in the system with full details including
 * warehousing information and specifications.
 */

class Product {
  /**
   * @param {number} id - Unique product identifier
   * @param {string} category - Product category (e.g., "Electronics", "Clothing")
   * @param {string} title - Product name/title
   * @param {number} price - Product price (decimal)
   * @param {Array<Object>} warehouses - Array of warehouse locations with quantities
   *   - warehouse: {
   *       - locationId: number (warehouse location ID)
   *       - name: string (warehouse name)
   *       - quantity: number (units available at this location)
   *       - address: string (warehouse address)
   *     }
   * @param {Object} specifications - Product specifications/attributes
   *   - Example: { color: "Red", size: "M", material: "Cotton", weight: "200g" }
   * @param {Date} createdAt - When the product was created
   * @param {Date} updatedAt - When the product was last updated
   */
  constructor(
    id,
    category,
    title,
    price,
    warehouses = [],
    specifications = {},
    createdAt = new Date(),
    updatedAt = new Date()
  ) {
    this.id = id;
    this.category = category;
    this.title = title;
    this.price = price;
    this.warehouses = warehouses;
    this.specifications = specifications;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  /**
   * Calculate total stock across all warehouses
   */
  getTotalStock() {
    return this.warehouses.reduce((total, wh) => total + (wh.quantity || 0), 0);
  }

  /**
   * Check if product is in stock at any warehouse
   */
  isInStock() {
    return this.getTotalStock() > 0;
  }

  /**
   * Get product representation for API response
   */
  toJSON() {
    return {
      id: this.id,
      category: this.category,
      title: this.title,
      price: this.price,
      warehouses: this.warehouses,
      specifications: this.specifications,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

module.exports = Product;
