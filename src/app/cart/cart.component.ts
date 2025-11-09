import { Component, OnInit } from '@angular/core';
import { CartServiceService } from '../cart-service.service';
import { Livre } from '../module/livre';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {

  cartItems: Livre[] = [];

  constructor(private cartService: CartServiceService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
  }

  increaseQuantity(book: Livre) {
    // Using your logic hint: findIndex approach
    const i = this.cartItems.findIndex(item => item.id === book.id);
    if (i !== -1) {
      const newQuantity = this.cartItems[i].quantity + 1;
      const success = this.cartService.updateCartItem(book.id, newQuantity);
      if (success) {
        // Update local array to reflect changes
        this.cartItems = this.cartService.getCartItems();
      }
    }
  }

  decreaseQuantity(book: Livre) {
    const i = this.cartItems.findIndex(item => item.id === book.id);
    if (i !== -1 && this.cartItems[i].quantity > 1) {
      const newQuantity = this.cartItems[i].quantity - 1;
      const success = this.cartService.updateCartItem(book.id, newQuantity);
      if (success) {
        // Update local array to reflect changes
        this.cartItems = this.cartService.getCartItems();
      }
    }
  }

  removeFromCart(bookId: number) {
    // Using your logic hint: findIndex approach
    const i = this.cartItems.findIndex(item => item.id === bookId);
    if (i !== -1) {
      this.cartService.removeFromCart(bookId);
      this.cartItems = this.cartService.getCartItems();
    }
  }

  getTotalItems() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + item.globalPrice, 0);
  }

  clearCart() {
    this.cartService.clearCart();
    this.cartItems = [];
  }

  // Helper method to get available stock for a book
  getAvailableStock(bookId: number): number {
    return this.cartService.getAvailableStock(bookId);
  }
}