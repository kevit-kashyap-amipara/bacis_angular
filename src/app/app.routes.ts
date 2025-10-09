import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { ProductsComponent } from './products/products.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Default route
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'products', component: ProductsComponent },

  // Dynamic routes with parameters
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'user/:userId/profile', component: UserProfileComponent },

  // Route with query parameters
  { path: 'search', component: ProductsComponent },

  // Redirects
  { path: 'home', redirectTo: '', pathMatch: 'full' },

  // Wildcard route (404 page) - MUST be last!
  { path: '**', component: NotFoundComponent },
];
