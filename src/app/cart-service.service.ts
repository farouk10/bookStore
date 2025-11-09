import { Injectable } from '@angular/core';
import { Livre } from './module/livre';
import { BookServiceService } from './book-service.service';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

  constructor(private bookService: BookServiceService) { }

  cartItems: Livre[] = [];

  addToCart(book: Livre) {
    // Check if book is in stock
    if (book.golabalQty <= 0) {
      alert('Sorry, this book is out of stock!');
      return false;
    }

    // Using your logic hint: findIndex approach
    const i = this.cartItems.findIndex(item => item.id === book.id);
    
    if (i === -1) {
      // Book not in cart, add new item: cartItems = [...cartItems, book]
      const cartItem = { ...book };
      cartItem.quantity = 1;
      cartItem.globalPrice = cartItem.prix;
      this.cartItems = [...this.cartItems, cartItem];
    } else {
      // Book exists in cart, check if we can add more
      const originalBook = this.bookService.getBooksById(book.id);
      const totalNeeded = this.cartItems[i].quantity + 1;
      const originalStock = originalBook ? originalBook.golabalQty + this.getTotalQuantityInCart(book.id) : 0;
      
      if (totalNeeded > originalStock) {
        alert(`Cannot add more. Only ${originalStock} books available in total!`);
        return false;
      }
      
      this.cartItems[i].quantity += 1;
      this.cartItems[i].globalPrice = this.cartItems[i].quantity * this.cartItems[i].prix;
    }
    
    // Decrease stock
    book.golabalQty -= 1;
    return true;
  }

  // Helper method to get total quantity of a book in cart
  getTotalQuantityInCart(bookId: number): number {
    const cartItem = this.cartItems.find(item => item.id === bookId);
    return cartItem ? cartItem.quantity : 0;
  }

  // Helper method to get available stock for a book
  getAvailableStock(bookId: number): number {
    const originalBook = this.bookService.getBooksById(bookId);
    const quantityInCart = this.getTotalQuantityInCart(bookId);
    return originalBook ? originalBook.golabalQty + quantityInCart : 0;
  }

  getCartItems() {
    return this.cartItems;
  }

  getCartCount() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + item.globalPrice, 0);
  }

  removeFromCart(bookId: number) {
    // Using your logic hint: findIndex approach
    const i = this.cartItems.findIndex(item => item.id === bookId);
    if (i !== -1) {
      // Return stock when removing
      const originalBook = this.bookService.getBooksById(bookId);
      if (originalBook) {
        originalBook.golabalQty += this.cartItems[i].quantity;
      }
      this.cartItems.splice(i, 1);
    }
  }

  updateCartItem(bookId: number, newQuantity: number) {
    // Using your logic hint: findIndex approach
    const i = this.cartItems.findIndex(item => item.id === bookId);
    if (i !== -1 && newQuantity > 0) {
      const originalBook = this.bookService.getBooksById(bookId);
      const currentQuantity = this.cartItems[i].quantity;
      const originalStock = originalBook ? originalBook.golabalQty + currentQuantity : 0;
      
      // Check if new quantity exceeds available stock
      if (newQuantity > originalStock) {
        alert(`Cannot set quantity to ${newQuantity}. Only ${originalStock} books available in total!`);
        return false;
      }
      
      // Update stock based on quantity change
      const difference = newQuantity - currentQuantity;
      if (originalBook) {
        originalBook.golabalQty -= difference;
      }
      
      // Update cart item
      this.cartItems[i].quantity = newQuantity;
      this.cartItems[i].globalPrice = this.cartItems[i].quantity * this.cartItems[i].prix;
      return true;
    }
    return false;
  }

  clearCart() {
    // Return all stock when clearing cart
    this.cartItems.forEach(item => {
      const originalBook = this.bookService.getBooksById(item.id);
      if (originalBook) {
        originalBook.golabalQty += item.quantity;
      }
    });
    this.cartItems = [];
  }
}