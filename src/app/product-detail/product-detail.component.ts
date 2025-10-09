import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-detail" *ngIf="product">
      <button (click)="goBack()" class="back-button">← Back to Products</button>
      
      <div class="product-info">
        <h1>{{ product.name }}</h1>
        <p class="description">{{ product.description }}</p>
        <p class="price">\${{ product.price }}</p>
        <p class="id">Product ID: {{ product.id }}</p>
        
        <div class="actions">
          <button (click)="addToCart()" class="btn-primary">Add to Cart</button>
          <button (click)="goToNextProduct()" class="btn-secondary">Next Product</button>
          <button (click)="goToUserProfile()" class="btn-tertiary">View Profile</button>
        </div>
      </div>
    </div>
    
    <div *ngIf="!product" class="not-found">
      <h2>Product not found!</h2>
      <button (click)="goBack()">Back to Products</button>
    </div>
  `,
  styles: [`
    .product-detail { padding: 2rem; }
    .back-button { 
      background: none; border: none; color: #007bff; 
      cursor: pointer; font-size: 1rem; margin-bottom: 2rem;
    }
    .product-info { max-width: 600px; }
    .price { font-size: 2rem; color: #28a745; font-weight: bold; }
    .actions { margin-top: 2rem; }
    .btn-primary, .btn-secondary, .btn-tertiary { 
      padding: 1rem 2rem; margin-right: 1rem; border: none; 
      border-radius: 5px; cursor: pointer; 
    }
    .btn-primary { background: #007bff; color: white; }
    .btn-secondary { background: #6c757d; color: white; }
    .btn-tertiary { background: #17a2b8; color: white; }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: any = null;
  productId: string = '';

  // Mock products data
  products = [
    { id: 1, name: 'Laptop', description: 'High-performance laptop for gaming and work', price: 999 },
    { id: 2, name: 'Phone', description: 'Latest smartphone with amazing camera', price: 699 },
    { id: 3, name: 'Tablet', description: 'Portable tablet for reading and entertainment', price: 399 },
    { id: 4, name: 'Headphones', description: 'Wireless noise-cancelling headphones', price: 199 },
    { id: 5, name: 'Watch', description: 'Smart watch with health tracking', price: 299 }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Get route parameter
    this.route.params.subscribe(params => {
      this.productId = params['id'];
      this.loadProduct(parseInt(this.productId));
    });
  }

  loadProduct(id: number) {
    this.product = this.products.find(p => p.id === id);
  }

  goBack() {
    this.router.navigate(['/products']);
  }

  addToCart() {
    alert(`Added ${this.product.name} to cart!`);
  }

  goToNextProduct() {
    const currentId = parseInt(this.productId);
    const nextId = currentId + 1;
    this.router.navigate(['/product', nextId]);
  }

  goToUserProfile() {
    // Navigate with multiple parameters
    const userId = 123; // Mock user ID
    this.router.navigate(['/user', userId, 'profile']);
  }
}