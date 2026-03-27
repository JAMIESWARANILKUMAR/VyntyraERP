import { Controller, Get, Query } from "@nestjs/common";
import { Roles } from "../../common/auth/roles.decorator";
import { Policies } from "../../common/auth/policies.decorator";
import { SearchService } from "./search.service";

@Controller("search")
@Roles("admin", "faculty")
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get("global")
  @Policies("search:global")
  global(@Query("q") q = "") {
    return this.searchService.query(q);
  }
}
