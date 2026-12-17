import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  // public so the template can call authService.isLoggedIn() etc.
  constructor(public authService: AuthService) {}
}
