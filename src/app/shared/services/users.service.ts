import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/users';

  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http
      .get<User[]>(`${this.baseUrl}?email=${email}`)
      .pipe(map((users: User[]) => (users[0] ? users[0] : undefined)));
  }

  createNewUser(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }
}
