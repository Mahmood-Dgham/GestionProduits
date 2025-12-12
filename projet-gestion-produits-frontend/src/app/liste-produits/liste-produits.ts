import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Produit } from '../models/produit';
import { RouterModule } from '@angular/router';
import { Produitservice } from '../services/produitservice';

@Component({
  selector: 'app-liste-produits',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './liste-produits.html',
  styleUrls: ['./liste-produits.css'],
})
export class ListeProduits {
  filtre: string = '';
  showImages: boolean = true;
  products: Produit[] = [];

  public constructor(private produitservice: Produitservice) {}
  ngOnInit() {
    //this.products = this.produitservice.products;
    this.produitservice.getAllProduct().subscribe(data=>this.products=data)
  }
  supprimerProduit(id: number) {
    this.produitservice.deleteProduct(id).subscribe(() => {
      // Remove product from the list
      this.products = this.products.filter(p => p.id !== id);
    });
  }



  get produitsFiltres(): Produit[] {
    const f = this.filtre.toLowerCase();
    if (!f) return this.products;
    return this.products.filter((p) => p.name.toLowerCase().includes(f) || String(p.id).includes(f));
  }
  toggleImages() {
    this.showImages = !this.showImages;
  }
}
