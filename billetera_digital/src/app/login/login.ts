import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  password: string = '';
  email: string = '';
  showpassword: boolean = false
  showemail: boolean = false

  constructor(
    private router: Router,
  ) {
    this.email = '';
    this.password = '';
  }
 private validarPassword(password: string): boolean {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  }
    
  login() {
    if (!this.email) {
      this.showemail = true
    } else {
      this.showemail = false
    }
    if (!this.password) {
      this.showpassword = true;
    } else {
      this.showpassword = false;
    }

    if (this.email == 'jona' && this.password == '1234') {
      alert('login successful!')

     
      const token = 'token_' + new Date().getTime(); 
      localStorage.setItem('token', token);

     
      setTimeout(() => {
        localStorage.removeItem('token');
        alert('Tu sesión ha expirado, vuelve a iniciar sesión.');
        this.router.navigateByUrl('/login');
      }, 3 * 60 * 1000); 

      this.router.navigateByUrl('/dashboard')
    } else {
      alert('invalid username or password')
    }
  }
}
