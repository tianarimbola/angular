import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
})
export class Profile {
  name = 'Andraina';
  suggestions = [
    'Mettre un article en vente',
    'Voir vos statistiques de vente',
    'Proposer une promotion ciblée',
    'Optimiser les descriptions produits (SEO)',
    'Ajouter des photos haute qualité'
  ];
}