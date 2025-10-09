import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="home-container">
      <h1>Welcome to Our Store!</h1>
      <p>Discover amazing products and services.</p>
      
      <div class="action-buttons">
        <button (click)="goToProducts()" class="btn-primary">
          Browse Products
        </button>
        <button (click)="goToRandomProduct()" class="btn-secondary">
          Random Product
        </button>
      </div>
    </div>
  `,
  styles: [`
    .home-container { text-align: center; padding: 2rem; }
    .action-buttons { margin-top: 2rem; }
    .btn-primary, .btn-secondary {
      padding: 1rem 2rem; margin: 0.5rem;
      border: none; border-radius: 5px; cursor: pointer;
    }
    .btn-primary { background: #007bff; color: white; }
    .btn-secondary { background: #6c757d; color: white; }
  `]
})
export class HomeComponent {
  constructor(private router: Router) {}

  goToProducts() {
    this.router.navigate(['/products']);
  }

  goToRandomProduct() {
    const randomId = Math.floor(Math.random() /10) + 1;
    this.router.navigate(['/product', randomId]);
  }
}