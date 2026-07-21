import { DatabaseService } from "@/lib/database/database.service";

export interface ProductsRepository {
  list(): Promise<unknown[]>;
  getById(productId: string): Promise<unknown | null>;
  create(input: unknown): Promise<unknown>;
  update(productId: string, input: unknown): Promise<unknown>;
  remove(productId: string): Promise<void>;
}

export class SupabaseProductsRepository implements ProductsRepository {
  constructor(private readonly db: DatabaseService) {}

  async list() {
    return this.db.notImplemented<unknown[]>("ProductsRepository.list");
  }

  async getById(_productId: string) {
    return this.db.notImplemented<unknown | null>("ProductsRepository.getById");
  }

  async create(_input: unknown) {
    return this.db.notImplemented<unknown>("ProductsRepository.create");
  }

  async update(_productId: string, _input: unknown) {
    return this.db.notImplemented<unknown>("ProductsRepository.update");
  }

  async remove(_productId: string) {
    return this.db.notImplemented<void>("ProductsRepository.remove");
  }
}
