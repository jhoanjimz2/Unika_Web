import { CommonModule }                      from '@angular/common';
import { Component, OnInit, OnDestroy }      from '@angular/core';
import { TypeProyect }                       from '../../interfaces/projects/type';
import { combineLatest, Subject, takeUntil } from 'rxjs';
import { ProjectsService }                   from '../../services/projects.service';
import { Project }                           from '../../interfaces/projects/project';
import { FormattNumberPipe }                 from '../../pipes/formatt-number.pipe';

@Component({
  selector: 'app-market-update',
  standalone: true,
  imports: [CommonModule, FormattNumberPipe],
  templateUrl: './market-update.component.html',
  styleUrl: './market-update.component.scss'
})
export class MarketUpdateComponent implements OnInit, OnDestroy {

  // Data observables
  tokenTypes: TypeProyect[] = [];
  projects: Project[] = [];
  filteredProjects: Project[] = [];

  // UI state
  selectedTypeId: string | null = null;
  isLoading = true;

  // Favoritos (puedes moverlo a un servicio si quieres persistencia)
  favorites: Set<string> = new Set();

  private destroy$ = new Subject<void>();

  constructor(private projectsService: ProjectsService) {}

  ngOnInit(): void {
    this.loadData();
    this.loadFavoritesFromStorage();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadData(): void {
    // Cargar tipos de tokens
    this.projectsService.typeProyects();

    // Cargar todos los proyectos
    this.projectsService.allProjects();

    // Suscribirse a ambos observables
    combineLatest([
      this.projectsService.getAllTypes(),
      this.projectsService.getAllProjects()
    ])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([types, projects]) => {
        this.tokenTypes = types;
        this.projects = projects;
        this.filterProjects();
        this.isLoading = false;
      });
  }

  /**
   * Filtra proyectos según el tipo seleccionado
   */
  private filterProjects(): void {
    if (!this.selectedTypeId) {
      // Si no hay tipo seleccionado, mostrar todos
      this.filteredProjects = this.projects;
    } else {
      // Filtrar por tipo seleccionado
      this.filteredProjects = this.projects.filter(
        project => project.type === this.selectedTypeId
      );
    }
  }

  /**
   * Selecciona o deselecciona un tipo de token
   */
  selectType(typeId?: string): void {
    if (!typeId) {
      this.selectedTypeId = null
    } else {
      // Si el tipo ya está seleccionado, lo deseleccionamos
      this.selectedTypeId = this.selectedTypeId === typeId ? null : typeId;
    }
    this.filterProjects();
  }

  /**
   * Verifica si un tipo está seleccionado
   */
  isTypeSelected(typeId?: string): boolean {
    if (!typeId) {
      return this.selectedTypeId === null;
    }
    return this.selectedTypeId === typeId;
  }

  /**
   * Obtiene la URL del logo o un placeholder
   */
  getProjectLogo(project: Project): string {
    return project.logo || `https://placehold.co/40x40?text=${project.name}`;
  }

  /**
   * Determina si el cambio es positivo
   */
  isPriceChangePositive(change: number | undefined): boolean {
    return (change || 0) >= 0;
  }

  /**
   * Calcula el market cap (ajusta según tu lógica de negocio)
   */
  getMarketCap(project: Project): number {
    return project.price;
  }

  /**
   * Toggle favorito
   */
  toggleFavorite(projectId: string): void {
    if (this.favorites.has(projectId)) {
      this.favorites.delete(projectId);
    } else {
      this.favorites.add(projectId);
    }
    this.saveFavoritesToStorage();
  }

  /**
   * Verifica si un proyecto es favorito
   */
  isFavorite(projectId: string): boolean {
    return this.favorites.has(projectId);
  }

  /**
   * Carga favoritos desde localStorage
   */
  private loadFavoritesFromStorage(): void {
    try {
      const stored = localStorage.getItem('favoriteProjects');
      if (stored) {
        this.favorites = new Set(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }

  /**
   * Guarda favoritos en localStorage
   */
  private saveFavoritesToStorage(): void {
    try {
      localStorage.setItem('favoriteProjects', JSON.stringify([...this.favorites]));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }

  /**
   * Tracking function para ngFor (mejora performance)
   */
  trackByTypeId(index: number, type: TypeProyect): string {
    return type.id;
  }

  /**
   * Tracking function para proyectos
   */
  trackByProjectId(index: number, project: Project): string {
    return project.id;
  }
}
