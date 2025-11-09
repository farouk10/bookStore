import { Component, OnInit } from '@angular/core';
import { BookServiceService } from '../book-service.service';
import { ActivatedRoute } from '@angular/router';
import { Livre } from '../module/livre';
import { CartServiceService } from '../cart-service.service';

@Component({
  selector: 'app-book-details',
  standalone: false,
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss'
})
export class BookDetailsComponent implements OnInit {
  bookid!:number;

  book:any = new Livre();

  constructor(private bookService:BookServiceService, private route: ActivatedRoute,private cartService:CartServiceService){

  }
  
  ngOnInit(): void {
    
    this.bookid=Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.bookService.getBooksById(this.bookid);

  }
  addToCart() {
    console.log('Adding book to cart:', this.book); // Add this line
    if (this.book && this.book.id) {
      const success = this.cartService.addToCart(this.book);
      if (success) {
        alert('Book added to cart!');
      }
    }
  }

 
}
