import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { Produit } from '../models/produit';
import { Produitservice } from '../services/produitservice';

@Component({
  selector: 'app-produit-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: 'produit-details.html',

  styles: [],
})
export class ProduitDetails implements OnInit {
  product?: Produit;
  productId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produitService: Produitservice
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    this.productId = Number(idParam);
    this.produitService.getProductById(this.productId).subscribe({
      next: (p) => (this.product = p),
    });
  }
  goToProducts() {
    this.router.navigate(['/products']);
  }
}
