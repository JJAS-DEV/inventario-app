import { User } from "./User";

export class Cliente extends User {
  direccion!: string;
  telefono!: string;
  rut!: string;
}