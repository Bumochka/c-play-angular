import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../shared/services/auth.service';
import { User } from '../../../../shared/models/user.model';
import { DropdownDirective } from '../../../../shared/directives/dropdown.directive';

@Component({
  imports: [RouterLink, RouterLinkActive, DropdownDirective],
  selector: 'cplay-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  user: User = { email: '', password: '', name: 'Гость' };

  ngOnInit() {
    const savedUser = window.localStorage.getItem('user');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
  }
  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
