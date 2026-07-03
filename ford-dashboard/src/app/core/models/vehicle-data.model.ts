export interface VehicleData {
  id: number;
  odometro: number;
  nivelCombustivel: number;
  status: 'on' | 'off' | string;
  lat: number;
  long: number;
}

export interface VehicleDataRequest {
  vin: string;
}
