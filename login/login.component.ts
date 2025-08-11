import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  onLogin() {
    if (this.email && this.password) {
      alert(`Welcome, ${this.email}!`);
    } else {
      alert('Please enter both email and password.');
    }
  }
}
