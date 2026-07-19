import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent , IonButtons, IonButton, IonIcon, IonSearchbar, IonCard, IonFooter} from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSearchbar, IonCard,IonFooter],
})
export class HomePage {
  constructor(private router: Router) {}

  goToLogin() {
    // Add any logic here if needed
    this.router.navigate(['/login']);
  }
}

