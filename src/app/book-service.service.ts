import { Injectable } from '@angular/core';
import { Livre } from './module/livre';

@Injectable({
  providedIn: 'root'
})
export class BookServiceService {

  constructor() { }

  private books:Livre[]  = [
    {id:1, titre: 'The Galactic Guardians',
      desc: 'Embark on an interstellar journey with a team of heroes protecting the universe from cosmic threats',
      auteur: 'Emily Thorne',
      prix: 199,
      couverture:'book1.jpg',
    promo: false, quantity:0, globalPrice:0, golabalQty:0},

    {id:2, titre: 'Mystic Realms: The Sorcerers Quest', desc:'Dive into a magical world filled with enchantment and mystery, where sorcerers battle dark forces', auteur: 'David Harper', prix: 49, couverture:'book2.jpg',
    promo: true, quantity:0, globalPrice:0, golabalQty:7},
    {id:3, titre: 'Chronicles of the Shadow Knight', desc:'Follow the story of a lone warrior fighting against the corruption in a dystopian city', auteur: 'Clara Bennett', prix: 99, couverture:'book5.jpg',
    promo: true, quantity:0, globalPrice:0, golabalQty:0},
    {id:4, titre: 'Legends of the Elementals', desc:'Explore the adventures of characters who wield the powers of earth, wind, fire, and water', auteur: 'Michael Stevenson', prix: 39, couverture:'book4.jpg',
    promo: false, quantity:0, globalPrice:0, golabalQty:8},
    {id:5, titre: 'Cybernetics: Rise of the Machines', desc:'Experience a thrilling tale where humans and androids clash in a futuristic world', auteur: 'Sophia Lin', prix: 198.99, couverture:'book5.jpg',
    promo: false, quantity:0, globalPrice:0, golabalQty:10},
    {id:6, titre: 'The Enigma Society: Secrets Unveiled', desc:'Join a group of detectives unraveling supernatural mysteries across the globe', auteur: 'Alexander Reid', prix: 30, couverture:'book3.jpg',
    promo: true, quantity:0, globalPrice:0, golabalQty:30},
    {id:7, titre: 'Quantum Leap: Time Travelers', desc:'Journey through different eras with travelers who can manipulate time itself', auteur: 'Lily Anderson', prix: 290, couverture:'book5.jpg',
    promo: false, quantity:0, globalPrice:0, golabalQty:0},
    {id:8, titre: 'Vampires Vengeance: Bloodlines', desc:'Discover a gripping narrative of vampires seeking redemption and revenge in a modern setting', auteur: 'Thomas Gray', prix: 290, couverture:'book1.jpg',
    promo: false, quantity:0, globalPrice:0, golabalQty:50}
  ];

  getBooks(){
    return this.books;
  }

  getBooksById(id:number){

    return this.books.find( b => b.id == id);
  }

}

