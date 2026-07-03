import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { pluck } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { Vehicle, VehiclesResponse } from '../models/vehicle.model';
import { VehicleData, VehicleDataRequest } from '../models/vehicle-data.model';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private http: HttpClient) {}

  /**
   * GET /vehicles -> { vehicles: Vehicle[] }
   * Usa o operador "pluck" do RxJS para extrair somente o array "vehicles"
   * do corpo da resposta.
   */
  getVehicles(): Observable<Vehicle[]> {
    return this.http
      .get<VehiclesResponse>(`${environment.apiUrl}/vehicles`)
      .pipe(pluck('vehicles'));
  }

  /**
   * POST /vehicleData -> dados telemétricos de um veículo específico a partir do VIN.
   */
  getVehicleData(vin: string): Observable<VehicleData> {
    const body: VehicleDataRequest = { vin };
    return this.http.post<VehicleData>(`${environment.apiUrl}/vehicleData`, body);
  }
}
