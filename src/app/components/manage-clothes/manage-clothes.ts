/**
 * ManageClothes component
 * - Lists products and provides a small form to upload an image and create a product
 * - Upload flow: upload image (POST /api/uploads/images) -> get filename -> POST /product with filename in url_image
 * - This file keeps UI state and performs minimal client validation; move business logic to services in larger apps
 */

// Importe les éléments nécessaires d'Angular
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ProductService } from '../../services/product.service';

// Interface Admin: représente un administrateur avec un ID, un nom et un mot de passe
export interface Admin {
  admin_id: number;        // Identifiant unique de l'admin
  admin_name: string;      // Nom de l'admin
  password?: string;       // Mot de passe (optionnel)
}

// Interface Type: représente un type de vêtement (ex: "T-shirt", "Pantalon")
export interface Type {
  type_id: number;         // Identifiant unique du type
  type_name: string;       // Nom du type
}

// Interface Size: représente une taille (ex: "S", "M", "L", "XL")
export interface Size {
  size_id: number;         // Identifiant unique de la taille
  size_name: string;       // Nom de la taille
}

// Interface Product: représente un produit/vêtement avec ses propriétés
export interface Product {
  product_id: number;                    // Identifiant unique du produit
  admin_id?: number | Admin | null;      // ID simple ou objet Admin imbriqué (du serveur)
  type_id?: number | Type | null;        // ID simple ou objet Type imbriqué (du serveur)
  size_id?: number | Size | null;        // ID simple ou objet Size imbriqué (du serveur)
  product_name: string;                  // Nom du produit
  product_price: number;                 // Prix du produit
  product_date: string;                  // Date de création (format ISO)
  product_quantity: number;              // Quantité disponible
  url_image?: string | null;             // URL ou chemin vers l'image du produit
}

// Décorateur @Component: définit que c'est un composant Angular
@Component({
  selector: 'app-manage-clothes',           // Permet d'utiliser <app-manage-clothes> dans les templates
  standalone: true,                         // Ce composant n'a pas besoin de module
  imports: [CommonModule, FormsModule],     // Importe les modules nécessaires pour les fonctionnalités du composant
  templateUrl: './manage-clothes.html',     // Fichier HTML associé à ce composant
  styleUrls: ['./manage-clothes.css'],      // Fichier CSS associé à ce composant
})

// Classe du composant ManageClothes qui gère la liste et la création des produits
export class ManageClothes implements OnInit {
  // ===== PROPRIÉTÉS POUR LES DONNÉES =====
  
  products: Product[] = [];           // Liste de tous les produits affichés
  admins: Admin[] = [];              // Liste de tous les administrateurs disponibles
  types: Type[] = [];                // Liste de tous les types de vêtements disponibles
  sizes: Size[] = [];                // Liste de toutes les tailles disponibles

  // ===== PROPRIÉTÉS POUR LA PAGINATION =====
  
  currentPage = 1;                   // Page courante affichée
  itemsPerPage = 10;                 // Nombre de produits par page (2 lignes × 5 colonnes)
  Math = Math;                       // Expose Math pour utiliser Math.ceil dans le template

  // ===== PROPRIÉTÉS POUR LE FILTRAGE PAR TYPE ET SIZE =====
  
  selectedTypeId: number | null = null;  // Type sélectionné pour filtrer (null = afficher tous)
  selectedSizeId: number | null = null;  // Size sélectionné pour filtrer (null = afficher tous)

  // ===== PROPRIÉTÉS POUR LE STATUT DE CHARGEMENT =====
  
  adminsLoading = false;             // Indicateur: en train de charger les admins?
  typesLoading = false;              // Indicateur: en train de charger les types?
  sizesLoading = false;              // Indicateur: en train de charger les tailles?

  // ===== PROPRIÉTÉS POUR LES MESSAGES D'ERREUR =====
  
  adminError = '';                   // Message d'erreur lors du chargement des admins
  typesError = '';                   // Message d'erreur lors du chargement des types
  sizesError = '';                   // Message d'erreur lors du chargement des tailles

  // ===== PROPRIÉTÉS POUR LA FORME DE CRÉATION DE PRODUIT =====
  
  showForm = false;                  // Indicateur: afficher le formulaire de création?
  newProduct: Partial<Product> = {}; // Nouvel objet produit en cours de création (propriétés optionnelles)

  // ===== PROPRIÉTÉS POUR L'UPLOAD D'IMAGE =====
  
  selectedFile: File | null = null;          // Fichier image sélectionné par l'utilisateur
  selectedFileName = '';                     // Nom du fichier sélectionné
  preview: string | null = null;             // Aperçu en base64 de l'image
  uploadProgress: number | null = null;      // Pourcentage de progression de l'upload
  uploadError = '';                          // Message d'erreur si l'upload échoue
  uploading = false;                         // Indicateur: en train de faire l'upload?
  successMessage = '';                       // Message de succès après création

  // Compteur pour générer des IDs uniques pour les produits locaux
  private nextId = 1;

  // Constructeur: initialise le service HTTP et ProductService
  constructor(private http: HttpClient, private productService: ProductService) {
    // Les produits seront chargés depuis le backend dans ngOnInit()
  }

  // ngOnInit: fonction appelée après l'initialisation du composant
  ngOnInit(): void {
    // Charge les données initiales depuis le serveur
    this.loadProducts();  // Charge tous les produits
    this.loadAdmins();    // Charge tous les administrateurs
    this.loadTypes();     // Charge tous les types de vêtements
    this.loadSizes();     // Charge toutes les tailles
  }

  // Bascule la visibilité du formulaire de création de produit
  toggleForm() {
    // Inverse l'état: affiche ou cache le formulaire
    this.showForm = !this.showForm;
    // Si on affiche le formulaire, le vide pour un nouveau produit
    if (this.showForm) this.newProduct = {};
  }

  // ===== MÉTHODES DE CHARGEMENT DES DONNÉES DEPUIS LE SERVEUR =====

  // Charge la liste de tous les produits depuis le serveur
  loadProducts() {
    // Fait une requête HTTP GET vers le serveur
    this.http.get<Product[]>('http://localhost:8080/product').subscribe({
      // Si la requête réussit (next)
      next: (list) => {
        // Filtre pour exclure les produits avec des champs vides (bug du serveur)
        this.products = (list || []).filter(p => p.product_name && p.product_price !== null);
      },
      // Si la requête échoue (error)
      error: (err) => {
        console.error('Failed to load products', err);  // Affiche l'erreur dans la console
        this.products = [];  // Initialise une liste vide
      },
    });
  }

  // Charge la liste des administrateurs depuis le serveur
  loadAdmins() {
    this.adminsLoading = true;    // Indique que le chargement est en cours
    this.adminError = '';         // Réinitialise les erreurs précédentes
    
    // Fait une requête HTTP GET vers le serveur
    this.http.get<Admin[]>('http://localhost:8080/admin').subscribe({
      // Si la requête réussit (next)
      next: (list) => {
        this.admins = list || [];     // Stocke la liste reçue
        this.adminsLoading = false;   // Le chargement est terminé
      },
      // Si la requête échoue (error)
      error: (err) => {
        console.error('Failed to load admins', err);  // Affiche l'erreur dans la console
        this.adminError = 'Could not load admins. Check server/CORS.';  // Message pour l'utilisateur
        this.adminsLoading = false;                   // Le chargement est terminé
      },
    });
  }

  // Charge la liste des types de vêtements depuis le serveur
  loadTypes() {
    this.typesLoading = true;     // Indique que le chargement est en cours
    this.typesError = '';         // Réinitialise les erreurs précédentes
    
    // Fait une requête HTTP GET vers le serveur
    this.http.get<Type[]>('http://localhost:8080/type').subscribe({
      // Si la requête réussit (next)
      next: (list) => {
        this.types = list || [];      // Stocke la liste reçue
        this.typesLoading = false;    // Le chargement est terminé
      },
      // Si la requête échoue (error)
      error: (err) => {
        console.error('Failed to load types', err);  // Affiche l'erreur dans la console
        this.typesError = 'Could not load types.';   // Message pour l'utilisateur
        this.typesLoading = false;                   // Le chargement est terminé
      },
    });
  }

  // Charge la liste des tailles depuis le serveur
  loadSizes() {
    this.sizesLoading = true;     // Indique que le chargement est en cours
    this.sizesError = '';         // Réinitialise les erreurs précédentes
    
    // Fait une requête HTTP GET vers le serveur
    this.http.get<Size[]>('http://localhost:8080/size').subscribe({
      // Si la requête réussit (next)
      next: (list) => {
        this.sizes = list || [];      // Stocke la liste reçue
        this.sizesLoading = false;    // Le chargement est terminé
      },
      // Si la requête échoue (error)
      error: (err) => {
        console.error('Failed to load sizes', err);  // Affiche l'erreur dans la console
        this.sizesError = 'Could not load sizes.';   // Message pour l'utilisateur
        this.sizesLoading = false;                   // Le chargement est terminé
      },
    });
  }

  // ===== MÉTHODES POUR CRÉER UN PRODUIT =====

  // Ajoute un produit localement (sans appel au serveur) - utile pour tester rapidement l'interface
  addLocalProduct() {
    // Validation minimale: vérifie que les champs obligatoires sont remplis
    if (!this.newProduct.product_name || !this.newProduct.product_price || !this.newProduct.product_date || !this.newProduct.product_quantity) {
      return; // Arrête la fonction si la validation échoue
    }

    // Crée un nouvel objet Product avec les données du formulaire
    const p: Product = {
      product_id: this.nextId++,                                // Génère un ID unique
      admin_id: this.newProduct.admin_id ?? null,              // Admin sélectionné ou null
      type_id: this.newProduct.type_id ?? null,                // Type sélectionné ou null
      size_id: this.newProduct.size_id ?? null,                // Taille sélectionnée ou null
      product_name: String(this.newProduct.product_name),      // Convertit en string
      product_price: Number(this.newProduct.product_price),    // Convertit en nombre
      product_date: new Date(this.newProduct.product_date as string).toISOString(),  // Convertit en format ISO
      product_quantity: Number(this.newProduct.product_quantity),  // Convertit en nombre
      url_image: this.newProduct.url_image,                    // URL de l'image
    };

    // Ajoute le produit à la liste en créant une nouvelle liste (immutabilité)
    this.products = [...this.products, p];
    // Ferme le formulaire après l'ajout
    this.toggleForm();
  }

  // ===== MÉTHODES POUR GÉRER L'UPLOAD D'IMAGES =====

  // Appelée quand l'utilisateur sélectionne un fichier image
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;  // Récupère l'élément input
    if (!input.files || input.files.length === 0) return;  // Vérifie qu'un fichier a été sélectionné
    
    this.selectedFile = input.files[0];               // Stocke le fichier sélectionné
    this.selectedFileName = this.selectedFile.name;   // Stocke le nom du fichier
    this.uploadError = '';                            // Réinitialise les erreurs
    
    // Crée un aperçu (preview) en base64 de l'image
    const reader = new FileReader();
    reader.onload = () => (this.preview = reader.result as string);  // Stocke l'aperçu
    reader.readAsDataURL(this.selectedFile);  // Lit le fichier en tant qu'URL de données
  }

  // Réinitialise tous les état d'upload après l'opération
  resetUploadState() {
    this.selectedFile = null;        // Efface le fichier sélectionné
    this.selectedFileName = '';      // Efface le nom du fichier
    this.preview = null;             // Efface l'aperçu
    this.uploadProgress = null;      // Efface la progression
    this.uploadError = '';           // Efface les erreurs
    this.uploading = false;          // Indique que l'upload n'est plus en cours
    this.successMessage = '';        // Efface le message de succès
  }

  // Annule la création du produit et ferme le formulaire
  cancelForm() {
    this.resetUploadState();        // Réinitialise les états d'upload
    this.newProduct = {};           // Efface les données du produit
    this.uploadError = '';          // Efface les erreurs
    this.successMessage = '';       // Efface le message de succès
    this.showForm = false;          // Cache le formulaire
  }

  // ===== CRÉATION DE PRODUIT AVEC UPLOAD D'IMAGE =====

  // Crée un produit sur le serveur avec téléchargement d'image (si fournie)
  // Flux: valider -> (upload image si fournie) -> créer produit -> mettre à jour l'interface
  createProductRemote() {
    // Réinitialise les messages d'erreur et de succès
    this.uploadError = '';
    this.successMessage = '';

    // Valide que tous les champs obligatoires sont remplis
    if (!this.validateRequiredFields()) {
      this.uploadError = 'Missing required product fields.';  // Message d'erreur
      return;
    }

    // Indique que l'opération de création est en cours
    this.setUploading(true);

    // Fonction interne qui termine le processus en créant le produit
    const finishWithFilename = (filename?: string) => {
      const payload = this.buildPayload(filename);  // Construit l'objet à envoyer
      // Envoie le produit au serveur
      this.productService.createProduct(payload).subscribe({
        next: (created: any) => this.onCreateSuccess(created ?? payload),  // Succès
        error: (err) => this.onError('Failed to create product', err),     // Erreur
      });
    };

    // Si un fichier image a été sélectionné
    if (this.selectedFile) {
      // Crée un FormData pour envoyer le fichier
      const form = new FormData();
      form.append('file', this.selectedFile);
      
      // Appel le service pour uploader l'image
      this.productService.uploadImage(form).subscribe({
        // Si l'upload réussit
        next: (res) => {
          if (res?.filename) {
            this.setPreviewFromUploadResponse(res);  // Met à jour l'aperçu
            finishWithFilename(res.filename);        // Continue avec le nom du fichier
          } else {
            this.onError('Upload did not return filename');  // Erreur si pas de nom
          }
        },
        // Si l'upload échoue
        error: (err) => this.onError('Image upload failed', err),
      });
    } else {
      // Si pas de fichier, crée le produit directement avec l'URL fournie
      finishWithFilename(this.newProduct.url_image ?? undefined);
    }
  }

  // Valide que les champs obligatoires du produit sont remplis
  private validateRequiredFields() {
    return !!(this.newProduct.product_name && this.newProduct.product_price && this.newProduct.product_date && this.newProduct.product_quantity);
  }

  // Construit l'objet à envoyer au serveur (envoie les objets imbriqués comme demandé par le backend)
  private buildPayload(filename?: string) {
    // Le backend demande les IDs sous forme d'objets imbriqués: { "admin_id": 2 }
    const admin_id = this.newProduct.admin_id 
      ? { admin_id: typeof this.newProduct.admin_id === 'number' 
          ? this.newProduct.admin_id 
          : (this.newProduct.admin_id as Admin).admin_id }
      : null;
    
    const type_id = this.newProduct.type_id 
      ? { type_id: typeof this.newProduct.type_id === 'number' 
          ? this.newProduct.type_id 
          : (this.newProduct.type_id as Type).type_id }
      : null;
    
    const size_id = this.newProduct.size_id 
      ? { size_id: typeof this.newProduct.size_id === 'number' 
          ? this.newProduct.size_id 
          : (this.newProduct.size_id as Size).size_id }
      : null;

    // Retourne l'objet à envoyer au serveur - format accepté par le backend
    return {
      admin_id,        // Objet: { admin_id: 2 }
      type_id,         // Objet: { type_id: 2 }
      size_id,         // Objet: { size_id: 2 }
      product_name: String(this.newProduct.product_name),
      product_price: Number(this.newProduct.product_price),
      product_date: new Date(this.newProduct.product_date as string).toISOString(),
      product_quantity: Number(this.newProduct.product_quantity),
      url_image: filename ?? this.newProduct.url_image ?? undefined,
    };
  }

  // ===== MÉTHODES DE GESTION DES RÉPONSES ET ERREURS =====

  // Appelée quand la création du produit réussit
  private onCreateSuccess(created: any) {
    // Le serveur retourne le produit avec les objets admin_id, type_id, size_id imbriqués
    
    // Réinitialise les états d'upload
    this.resetUploadState();
    // Ferme le formulaire
    this.toggleForm();
    // Indique que l'opération est terminée
    this.setUploading(false);
    
    // Affiche un message de succès à l'utilisateur
    this.successMessage = 'Produit créé avec succès.';
    
    // Recharge la liste complète des produits depuis le serveur
    // pour s'assurer que les données affichées sont à jour et correctes
    setTimeout(() => {
      this.loadProducts();
    }, 500);  // Délai court pour laisser le serveur traiter complètement
  }

  // Gère les erreurs pendant la création du produit
  private onError(message: string, err?: any) {
    console.error(message, err);  // Affiche l'erreur dans la console pour le debug
    // Affiche un message d'erreur à l'utilisateur
    this.uploadError = message + (err ? '. See console.' : '');
    // Indique que l'opération est terminée
    this.setUploading(false);
  }

  // Met à jour l'aperçu de l'image à partir de la réponse du serveur
  private setPreviewFromUploadResponse(res: { filename?: string; url?: string }) {
    // Si le serveur a retourné une URL, l'utilise directement ou la construit
    this.preview = res.url 
      ? (res.url.startsWith('http') ? res.url : `${'http://localhost:8080'}${res.url}`)  // Ajoute la base si nécessaire
      : this.productService.getImageUrl(res.filename!);  // Sinon, construit l'URL du fichier
  }

  // Indique que l'upload est en cours ou terminé
  private setUploading(value: boolean) {
    this.uploading = value;
  }

  // ===== MÉTHODES UTILITAIRES =====

  // Filtre les produits par type et réinitialise la pagination
  filterByType(typeId: number | null) {
    this.selectedTypeId = typeId;  // Stocke le type sélectionné
    this.currentPage = 1;          // Réinitialise à la première page
  }

  // Filtre les produits par size et réinitialise la pagination
  filterBySize(sizeId: number | null) {
    this.selectedSizeId = sizeId;  // Stocke la taille sélectionnée
    this.currentPage = 1;          // Réinitialise à la première page
  }

  // Retourne la liste des produits filtrés par type ET size
  getFilteredProducts(): Product[] {
    return this.products.filter((p) => {
      // Filtre par type si un type est sélectionné
      if (this.selectedTypeId !== null) {
        const typeId = typeof p.type_id === 'number' ? p.type_id : (p.type_id as any)?.type_id;
        if (typeId !== this.selectedTypeId) return false;
      }
      
      // Filtre par size si une taille est sélectionnée
      if (this.selectedSizeId !== null) {
        const sizeId = typeof p.size_id === 'number' ? p.size_id : (p.size_id as any)?.size_id;
        if (sizeId !== this.selectedSizeId) return false;
      }
      
      return true;  // Le produit passe les deux filtres
    });
  }

  // Supprime un produit via l'API du serveur avec confirmation
  removeProduct(id?: number) {
    if (!id) return;  // Vérifie que l'ID est fourni
    
    // Demande une confirmation à l'utilisateur avant suppression
    if (!confirm('Are you sure you want to delete this product?')) {
      return;  // Annule la suppression si l'utilisateur refuse
    }
    
    // Fait une requête HTTP DELETE vers le serveur
    this.http.delete(`http://localhost:8080/product/${id}`).subscribe({
      // Si la suppression réussit
      next: () => {
        // Supprime le produit de la liste locale
        this.products = this.products.filter((x) => x.product_id !== id);
        console.log(`Product ${id} deleted successfully`);
      },
      // Si la suppression échoue
      error: (err) => {
        console.error('Failed to delete product', err);  // Affiche l'erreur dans la console
        alert('Could not delete product. Check server.'); // Avertit l'utilisateur
      },
    });
  }

  // Retourne l'URL de l'image du produit, en gérant les différents formats possibles
  previewImage(product: Product) {
    if (!product.url_image) return null;  // Pas d'image si vide
    
    // Si c'est déjà une URI de données (base64) ou une URL complète, la retourne directement
    if (product.url_image.startsWith('data:') || product.url_image.startsWith('http')) 
      return product.url_image;
    
    // Si c'est un chemin serveur (commence par /), ajoute la base du serveur
    if (product.url_image.startsWith('/')) 
      return `${'http://localhost:8080'}${product.url_image}`;
    
    // Sinon, c'est un nom de fichier retourné par l'uploader, construis l'URL complet
    return this.productService.getImageUrl(product.url_image);
  }

  // ===== MÉTHODES HELPER POUR AFFICHER LES DONNÉES =====

  // Retourne le nom du type à partir d'un ID (nombre) ou d'un objet Type
  getTypeName(typeId?: number | Type | null): string {
    if (!typeId) return 'Unknown';
    if (typeof typeId === 'number') return `Type #${typeId}`;
    return (typeId as Type).type_name || 'Unknown';
  }

  // Retourne le nom de la taille à partir d'un ID (nombre) ou d'un objet Size
  getSizeName(sizeId?: number | Size | null): string {
    if (!sizeId) return 'Unknown';
    if (typeof sizeId === 'number') return `Size #${sizeId}`;
    return (sizeId as Size).size_name || 'Unknown';
  }

  // Retourne le nom de l'admin à partir d'un ID (nombre) ou d'un objet Admin
  getAdminName(adminId?: number | Admin | null): string {
    if (!adminId) return 'Unknown';
    if (typeof adminId === 'number') return `Admin #${adminId}`;
    return (adminId as Admin).admin_name || 'Unknown';
  }
}