import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  template: `
    <div class="profile-container">
      <h1>User Profile</h1>
      <div class="profile-info">
        <p><strong>User ID:</strong> {{ userId }}</p>
        <p><strong>Name:</strong> John Doe</p>
        <p><strong>Email:</strong> john.doe&#64;example.com</p>
        <p><strong>Route:</strong> {{ currentRoute }}</p>
      </div>
    </div>
  `,
  styles: [`
    .profile-container { padding: 2rem; }
    .profile-info { 
      background: #f8f9fa; padding: 2rem; 
      border-radius: 8px; max-width: 400px; 
    }
  `]
})
export class UserProfileComponent implements OnInit {
  userId: string = '';
  currentRoute: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.userId = params['userId'];
      this.currentRoute = this.route.snapshot.url.join('/');
    });
  }
}