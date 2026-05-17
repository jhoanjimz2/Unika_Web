import { Component, OnInit, OnDestroy }      from '@angular/core';
import { Subject, takeUntil, combineLatest } from 'rxjs';
import { TypeProyect }                       from '../../../interfaces/projects/type';
import { Project }                           from '../../../interfaces/projects/project';
import { ProjectsService }                   from '../../../services/projects.service';
import { CommonModule }                      from '@angular/common';
import { FormattNumberPipe }                 from '../../../pipes/formatt-number.pipe';

@Component({
  selector: 'app-home-banner',
  standalone: true,
  imports: [
    CommonModule,
    FormattNumberPipe
  ],
  templateUrl: './home-banner.component.html',
  styleUrl: './home-banner.component.scss'
})
export class HomeBannerComponent implements OnInit, OnDestroy {
  // Data observables
  tokenTypes: TypeProyect[] = [];
  projects: Project[] = [];
  filteredProjects: Project[] = [];

  // UI state
  selectedTypeId: string | null = null;
  isLoading = true;

  // Partners data (mantén tu lógica existente)
  partners: string[] = [
    "assets/images/partner/partner1.png",
    "assets/images/partner/partner2.png",
    "assets/images/partner/partner3.png",
    "assets/images/partner/partner4.png",
    "assets/images/partner/partner5.png",
    "assets/images/partner/partner6.png",
  ];

  private destroy$ = new Subject<void>();

  constructor(private projectsService: ProjectsService) {}

  ngOnInit(): void {
    this.loadData();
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
   * Obtiene la URL del logo o un placeholder
   */
  getProjectLogo(project: Project): string {
    return project.logo || `https://placehold.co/40x40?text=${project.name}`;
  }

  /**
   * Calcula el cambio porcentual (placeholder - ajusta según tu lógica)
   */
  getPriceChange(project: Project): number {
    // Aquí deberías implementar tu lógica real de cambio de precio
    // Por ahora retorna un valor aleatorio para demo
    return project.percentageIncrease || 0;
  }

  /**
   * Determina si el cambio es positivo
   */
  isPriceChangePositive(change: number): boolean {
    return change >= 0;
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
