import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.html',
  styleUrls: ['./statistics.css'],
})
export class Statistics {
  metrics = [
    { label: 'Produits', value: 124 },
    { label: 'Ventes ce mois', value: 24 },
    { label: 'Revenu estimé', value: 1245000 },
    { label: 'Visites', value: 1840 },
  ];
}