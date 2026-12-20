import { Cliente } from "./Cliente";
import { DetalleSalida } from "./DetalleSalida";
import { User } from "./User";

export class Salida {
  idSalidad?: number;

  realizoOrden!: User;
  realizoDespacho!: User;
  cliente!: Cliente;

  fecha?: Date;
  estado?: string;

  detalles: DetalleSalida[] = [];

  total?: number;

  numeroFactura?: string;

  constructor() {
    this.realizoOrden = new User();
    this.realizoDespacho = new User();
    this.cliente = new Cliente();
    this.detalles = [];
  }
}