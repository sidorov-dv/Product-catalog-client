import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, API_USERS } from '../constants/constants';

@Injectable({ providedIn: 'root' })
export class UserService {

  constructor(private http: HttpClient) {}

  public getUsers(): Observable<User[]> {
    return this.http.get<User[]>(API_USERS);
  }

  public createUser(user: Omit<User, '_id' | 'createdAt'>): Observable<User> {
    return this.http.post<User>(API_USERS, user);
  }

  public deleteUser(id: string): Observable<any> {
    return this.http.delete(`${API_USERS}/${id}`);
  }

  public toggleActive(id: string, isActive: boolean): Observable<any> {
    return this.http.put(`${API_USERS}/${id}/status`, { isActive });
  }

  public changePassword(id: string, newPassword: string): Observable<any> {
    return this.http.put(`${API_USERS}/${id}/password`, { password: newPassword });
  }

}
