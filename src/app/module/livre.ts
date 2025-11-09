export class Livre {

    id!: number
    titre!: string
    desc!: string
    auteur!: string
    prix!: number
    couverture!: string
    promo!: boolean
    quantity!: number // how many books in the cart
    golabalQty!: number // nbr of book in the stock
    globalPrice!: number // quantity * prix
}