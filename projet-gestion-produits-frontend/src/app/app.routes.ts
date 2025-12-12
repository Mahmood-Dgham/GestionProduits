import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { PageNotFound } from './page-not-found/page-not-found';
import { ListeProduits } from './liste-produits/liste-produits';
import { ProduitDetails } from './produit-details/produit-details';

export const routes: Routes = [
  { path: 'accueil', component: Accueil },
  { path: 'products', component: ListeProduits },
  { path: 'products/:id', component: ProduitDetails },
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },//full bich ycompariha lkol
  { path: '**', component: PageNotFound },//wildCard
];
