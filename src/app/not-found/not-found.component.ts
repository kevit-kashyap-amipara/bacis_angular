import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundComponent {
  // Properties for interpolation examples
  pageTitle = '404 - Page Not Found';
  errorMessage = 'The page you are looking for does not exist.';
  currentYear = new Date().getFullYear();
  userName = 'John Doe';

  // Properties for property binding
  isButtonDisabled = false;
  imageUrl = 'https://picsum.photos/200/300';
  imageAlt = '404 Error Image';
  inputValue = 'Default text';

  // Properties for attribute binding
  customId = 'error-section';
  ariaLabel = 'Error page navigation';
  dataTestId = 'not-found-component';

  // Properties for class and style binding
  isError = true;
  isWarning = false;
  errorLevel = 'high';
  backgroundColor = '#f8f9fa';
  textColor = '#dc3545';
  fontSize = '18px';

  // Dynamic properties
  cssClasses = {
    'error-container': true,
    highlighted: this.isError,
    warning: this.isWarning,
  };

  dynamicStyles = {
    'background-color': this.backgroundColor,
    color: this.textColor,
    'font-size': this.fontSize,
    padding: '20px',
    'border-radius': '8px',
  };

  // Two-way binding properties
  userInput = 'Type something here...';
  userEmail = 'user@example.com';
  userAge = 25;
  isSubscribed = true;
  selectedColor = 'blue';
  userMessage = 'Hello World!';
  sliderValue = 50;

  // Separate properties for different examples
  manualInput = 'Manual binding example'; // Separate property for manual binding

  // Methods
  goHome() {
    console.log('Navigating to home page...');
  }

  toggleError() {
    this.isError = !this.isError;
    this.cssClasses['highlighted'] = this.isError;
  }

  getCurrentTime() {
    return new Date().toLocaleTimeString();
  }

  // Method to handle input change with proper typing
  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.manualInput = target.value;
  }
}
