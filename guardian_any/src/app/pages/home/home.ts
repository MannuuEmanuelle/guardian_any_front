import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  videoUrl: string = '';
  resultadoAnalise: any = null;

  analisarVideo() {
    if (!this.videoUrl) return;

    // Simulação do retorno que a API Python enviará no futuro
    this.resultadoAnalise = {
      classe: 'moderado', // Pode ser: 'estimulante', 'moderado' ou 'pouco-estimulante'
      classeText: 'Moderado',
      histograma: 'https://placehold.co/600x400/e2e8f0/475569?text=Histograma+Simulado'
    };
  }
}