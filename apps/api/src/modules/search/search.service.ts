import { Injectable } from "@nestjs/common";
import { SearchRepository } from "./repositories/search.repository";

@Injectable()
export class SearchService {
  constructor(private readonly searchRepository: SearchRepository) {}

  async query(searchText: string) {
    const needle = searchText.trim().toLowerCase();
    const start = performance.now();
    const data = await this.searchRepository.globalSearch(needle);

    return {
      tookMs: Number((performance.now() - start).toFixed(3)),
      data
    };
  }
}
