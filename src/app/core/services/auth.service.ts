import { inject, Injectable } from '@angular/core';
import { ApiResponse } from '../models/apiResponse';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  readonly API_BASE_URL="http://localhost:8080/api/v1/users"

  private http = inject(HttpClient)

  login(credentials:{email:string,password:string}):Observable<ApiResponse<{id:number,rol:string}>>{

    return this.http.post<ApiResponse<{id:number,rol:string}>>(this.API_BASE_URL+"/login",credentials).pipe(
      tap(res =>{
        localStorage.setItem("id",res.data.id.toString())
        localStorage.setItem("rol",res.data.rol)
      }),
    
      catchError(error => {
        const message = error.error?.message||"Error al iniciar Sesión."

        return throwError(() => new Error(message))
      })
    )
  }
}
