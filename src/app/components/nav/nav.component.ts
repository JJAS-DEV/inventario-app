import { Component, Input } from '@angular/core';
import { User } from '../../models/User';
import { Router, RouterLink } from '@angular/router';
import { SharingDataAuthService } from '../../services/auth/sharindata/sharing-data-auth.service';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
 constructor(
    private router: Router,
    public sharingDataAuthService: SharingDataAuthService
  ) {}

  get isLoggedIn(): boolean {
    return this.sharingDataAuthService.authState();
  }

  get roles(): string[] {
    return this.isLoggedIn
      ? this.sharingDataAuthService.getRoles()
      : [];
  }

  get username(): string {
    return this.isLoggedIn
      ? this.sharingDataAuthService.getUserName()
      : '';
  }

  logout(): void {
    this.sharingDataAuthService.logOut();
  }
}
