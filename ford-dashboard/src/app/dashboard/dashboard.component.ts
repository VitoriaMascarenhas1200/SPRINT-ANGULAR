import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, of } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  switchMap,
  catchError
} from 'rxjs/operators';

import { AuthService } from '../core/services/auth.service';
import { VehicleService } from '../core/services/vehicle.service';
import { Vehicle } from '../core/models/vehicle.model';
import { VehicleData } from '../core/models/vehicle-data.model';

interface VehicleDataRow extends VehicleData {
  vin: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  sidebarOpen = false;

  // ---------- Passo 8: veículos vindos do back-end (GET /vehicles) ----------
  vehicles: Vehicle[] = [];
  selectedVehicle: Vehicle | null = null;
  dropdownOpen = false;

  // ---------- Passo 9 e 10: cartões de métrica + imagem central ----------
  // (derivados diretamente de selectedVehicle no template)

  // ---------- Passo 11: tabela de busca por código (VIN) ----------
  private vinSearchTerm$ = new Subject<string>();
  vehicleDataRows: VehicleDataRow[] = [];
  vinSearchTerm = '';
  buscandoVin = false;
  erroVin: string | null = null;

  constructor(
    private authService: AuthService,
    private vehicleService: VehicleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarVeiculos();
    this.configurarBuscaVin();
  }

  private carregarVeiculos(): void {
    this.vehicleService.getVehicles().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles;
        const mustang = vehicles.find(v => v.vehicle.toLowerCase() === 'mustang');
        this.selectedVehicle = mustang ?? vehicles[0] ?? null;
      },
      error: () => this.vehicles = []
    });
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selecionarVeiculo(vehicle: Vehicle): void {
    this.selectedVehicle = vehicle;
    this.dropdownOpen = false;
  }

  /**
   * Pipeline reativo de busca de dados do veículo por VIN.
   * filter -> ignora termos vazios
   * debounceTime -> aguarda o usuário parar de digitar
   * distinctUntilChanged -> evita repetir a mesma busca
   * switchMap -> chama o back-end (POST /vehicleData) cancelando requisições anteriores
   */
  private configurarBuscaVin(): void {
    this.vinSearchTerm$
      .pipe(
        map(term => term.trim()),
        filter(term => term.length > 0),
        debounceTime(400),
        distinctUntilChanged(),
        switchMap(vin => {
          this.buscandoVin = true;
          this.erroVin = null;
          return this.vehicleService.getVehicleData(vin).pipe(
            map((data): VehicleDataRow => ({ ...data, vin })),
            catchError((err) => {
              this.erroVin = err?.error?.message ?? 'Código VIN não encontrado.';
              return of(null);
            })
          );
        })
      )
      .subscribe((row) => {
        this.buscandoVin = false;
        if (!row) {
          return;
        }
        this.vehicleDataRows = [
          row,
          ...this.vehicleDataRows.filter(r => r.vin !== row.vin)
        ];
      });
  }

  onVinSearchChange(term: string): void {
    this.vinSearchTerm$.next(term);
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
