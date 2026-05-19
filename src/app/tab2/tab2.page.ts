import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonImg, IonBadge } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Api } from '../services/api'; // Caminho corrigido aqui!

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, 
    IonButton, IonImg, IonBadge, CommonModule
  ]
})
export class Tab2Page implements OnInit {
  products: any[] = [];
  currentIndex: number = 0;
  isLoading: boolean = true;

  constructor(private apiService: Api) {}

  ngOnInit() {
    this.apiService.getProducts().subscribe({
      next: (data: any[]) => { // Tipagem adicionada aqui!
        this.products = data;
        this.isLoading = false;
      },
      error: (err: any) => { // Tipagem adicionada aqui!
        console.error('Erro ao buscar produtos:', err);
        this.isLoading = false;
      }
    });
  }

  nextProduct() {
    if (this.currentIndex < this.products.length - 1) {
      this.currentIndex++;
    }
  }

  prevProduct() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }
}