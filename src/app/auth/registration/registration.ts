import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators, } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { UsersService } from '../../shared/services/users.service';
import { User } from '../../shared/models/user.model';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'cplay-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration implements OnInit {
  private usersService = inject(UsersService);
  private router = inject(Router);

  form!: FormGroup;

  ngOnInit(): void {
    this.form = new FormGroup({
      email: new FormControl(
        null,
        [Validators.required, Validators.email],
        [this.forbiddenEmails.bind(this)],
      ),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      name: new FormControl(null, [Validators.required]),
      agree: new FormControl(false, [Validators.requiredTrue]),
    });
  }

  onSubmit(): void {
    const { email, password, name } = this.form.value;
    const user = new User(email, password, name);

    this.usersService.createNewUser(user).subscribe(() => {
      this.router.navigate(['/login'], {
        queryParams: {
          nowCanLogin: true,
        },
      });
    });
  }

  forbiddenEmails(control: AbstractControl): Observable<ValidationErrors | null> {
    return this.usersService.getUserByEmail(control.value).pipe(
      map((user: User | undefined) => {
        return user ? { forbiddenEmail: true } : null;
      }),
    );
  }
}
