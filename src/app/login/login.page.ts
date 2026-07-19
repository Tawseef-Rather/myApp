import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient('https://lqedmniizxewoktumkfq.supabase.co','sb_publishable_0YzPdOVXs_QYa37IoLnyMA_aWVIMQLQ');

import { IonHeader, IonToolbar, IonTitle, IonContent , IonButtons, IonButton, IonIcon, IonSearchbar, IonCard, IonFooter, IonInput, IonItem} from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  // Added CommonModule and FormsModule here so [(ngModel)] registers correctly
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSearchbar, IonCard, IonFooter, IonInput, IonItem]
})
export class LoginPage {
  userData = {
    username: '',
    password: ''
  };
  
  constructor(private router: Router) {}

  goToHome() {
    this.router.navigate(['/home']);
  }

  // Removed the parameters and used 'this.userData' instead
  async onLoginSubmit(){
        const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', this.userData.username)
      .eq('password', this.userData.password)
      .single();

    if (error || !data) {
      alert('Invalid username or password');
    } else {
      this.goToHome();
    }
  }

  async signInWithFacebook() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'facebook',
      options: {
        redirectTo: window.location.origin
      }
    });

    if (error) {
      console.error(error);
      alert(error.message);
    }
  }

  async signInWithLinkedin() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'linkedin',
      options: {
        redirectTo: window.location.origin
      }
    });

    if (error) {
      console.error(error);
      alert(error.message);
    }
  }
}