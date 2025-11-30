import {Component, OnInit} from '@angular/core';
import {NgForOf, NgIf} from '@angular/common';
import {config} from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [
    NgForOf, NgIf
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone : true
})

export class Products implements OnInit{
  products: any;
  constructor(product: Products) {
    this.products = product;
  }
  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts(){
    this.products.getAllProducts().subscribe({
      next : resp => {
        this.products = resp;
      },
      error : err => {
        console.log(err)
      }
    })
  }

  handleDelete(product: any){
    let v =confirm('etes vous sur de supprimer ce produit ?')
    if (v==true) {
       this.products.delete(product).subscribe({
         next : value => {
           this.getAllProducts();
         },
         error : err => {
           console.log(err);
         }
       });
       this.getAllProducts();
    }

  }
}
