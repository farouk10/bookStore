import { Component } from '@angular/core';
import { BookServiceService } from '../book-service.service';
import { Livre } from '../module/livre';
import { CartServiceService } from '../cart-service.service';

@Component({
  selector: 'app-books',
  standalone: false,
  templateUrl: './books.component.html',
  styleUrl: './books.component.scss'
})

export class BooksComponent {
  
  books: any[]=[]; 

  cartItems: Livre[] = [];

  constructor(private bookT:BookServiceService, private cartService:CartServiceService){}

  ngOnInit(){
   this.books = this.bookT.getBooks();
  }
  addToCart(book: Livre) {
    console.log('Adding book to cart:', book); // Add this line
    const success = this.cartService.addToCart(book);
    if (success) {
      //alert('Book added to cart!');
    }
  }

}
