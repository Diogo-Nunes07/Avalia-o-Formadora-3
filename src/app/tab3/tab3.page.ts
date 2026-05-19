import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonImg, IonBadge, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Api } from '../services/api'; // Caminho corrigido aqui!

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
    IonButton, IonImg, IonBadge, IonGrid, IonRow, IonCol, CommonModule
  ],
})
export class Tab3Page implements OnInit {
  products: any[] = [];
  showList: boolean = false;
  isLoading: boolean = false;

  constructor(private apiService: Api) {}

  ngOnInit() {}

  loadAllProducts() {
    this.showList = true;
    if (this.products.length === 0) {
      this.isLoading = true;
      this.apiService.getProducts().subscribe({
        next: (data: any[]) => { // Tipagem adicionada aqui!
          this.products = data;
          this.isLoading = false;
        },
        error: (err: any) => { // Tipagem adicionada aqui!
          console.error('Erro ao listar produtos:', err);
          this.isLoading = false;
        }
      });
    }
  }

  hideList() {
    this.showList = false;
  }
}