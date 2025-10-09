import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  products = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High-performance laptop for gaming and work',
      price: 999,
    },
    {
      id: 2,
      name: 'Phone',
      description: 'Latest smartphone with amazing camera',
      price: 699,
    },
    {
      id: 3,
      name: 'Tablet',
      description: 'Portable tablet for reading and entertainment',
      price: 399,
    },
    {
      id: 4,
      name: 'Headphones',
      description: 'Wireless noise-cancelling headphones',
      price: 199,
    },
    {
      id: 5,
      name: 'Watch',
      description: 'Smart watch with health tracking features',
      price: 299,
    },
  ];

  filteredProducts = [...this.products];

  constructor(private router: Router, private route: ActivatedRoute) {
    // Listen for query parameters
    this.route.queryParams.subscribe((params) => {
      if (params['search']) {
        this.filterBySearch(params['search']);
      }
    });
  }

  searchProducts(event: any) {
    const searchTerm = event.target.value;
    this.filterBySearch(searchTerm);

    // Update URL with search parameter
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { search: searchTerm },
      queryParamsHandling: 'merge',
    });
  }

  filterBySearch(searchTerm: string) {
    if (!searchTerm.trim()) {
      this.filteredProducts = [...this.products];
      return;
    }

    this.filteredProducts = this.products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  goToProduct(id: number) {
    this.router.navigate(['/product', id]);
  }
}
