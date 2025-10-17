import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule,FormBuilder, FormGroup, Validators } from '@angular/forms'
import { NgClass } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-form.component.html'
})
export class LoginFormComponent implements OnInit {
 
  loginForm!:FormGroup

  private fb:FormBuilder = inject(FormBuilder)
  private authservice:AuthService = inject(AuthService)
  private router:Router= inject(Router)

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ["",[Validators.required,Validators.email]],
      password: ["",[Validators.required,Validators.minLength(8)]]
    })
  }

  tryLogin(){
    this.authservice.login(this.loginForm.value).subscribe({
      next:(response)=>{
        console.log("exito")

        if(response.data.rol=="ADMIN"){
          this.router.navigate(["admin"])
        }

        if(response.data.rol=="USER"){
          this.router.navigate(["dashboard"])
        }

        if(response.data.rol=="PROFESSIONAL"){
          this.router.navigate(["professional"])
        }
      },
      error:(e:Error)=>{
        console.log(e)
        alert("Error")
      }
    })
  }
}