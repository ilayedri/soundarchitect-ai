import { DatabaseService } from "@/lib/database/database.service";

export interface CustomersRepository {
  list(): Promise<unknown[]>;
  getById(customerId: string): Promise<unknown | null>;
  create(input: unknown): Promise<unknown>;
  update(customerId: string, input: unknown): Promise<unknown>;
  remove(customerId: string): Promise<void>;
}

export class SupabaseCustomersRepository implements CustomersRepository {
  constructor(private readonly db: DatabaseService) {}

  async list() {
    return this.db.notImplemented<unknown[]>("CustomersRepository.list");
  }

  async getById(_customerId: string) {
    return this.db.notImplemented<unknown | null>("CustomersRepository.getById");
  }

  async create(_input: unknown) {
    return this.db.notImplemented<unknown>("CustomersRepository.create");
  }

  async update(_customerId: string, _input: unknown) {
    return this.db.notImplemented<unknown>("CustomersRepository.update");
  }

  async remove(_customerId: string) {
    return this.db.notImplemented<void>("CustomersRepository.remove");
  }
}
