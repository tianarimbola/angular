// ProductService expects the backend to provide the following endpoints:
// POST /api/uploads/images -> accepts multipart/form-data with field 'file'; returns { filename: 'uuid.jpg', url: '/api/uploads/images/uuid.jpg' }
// GET /api/uploads/images/{filename} -> serves the file
// POST /product -> accepts product JSON like the example in the UI and returns the created product

import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE = 'http://localhost:8080';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}

  uploadImage(formData: FormData): Observable<{ filename: string; url?: string }> {
    // matches your Spring Boot ImageController at POST /api/uploads/images
    return this.http.post<{ filename: string; url?: string }>(`${API_BASE}/api/uploads/images`, formData);
  }

  createProduct(payload: any): Observable<any> {
    return this.http.post(`${API_BASE}/product`, payload);
  }

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${API_BASE}/product`);
  }

  // Helper to construct the public URL for an uploaded image (server serves under /api/uploads/images/{filename})
  getImageUrl(filename: string) {
    return `${API_BASE}/api/uploads/images/${filename}`;
  }
}
