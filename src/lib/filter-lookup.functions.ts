import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  catalogueFilterMatches,
  normalizePartNumber,
  type FilterLookupResult,
  type FilterReference,
} from "./filter-lookup";

const LOOKUP_UNAVAILABLE = "The lookup is unavailable right now. Please ask our team instead.";

export const lookupFilter = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => z.object({ q: z.string().trim().max(80) }).parse(data))
  .handler(async ({ data }): Promise<FilterLookupResult> => {
    const key = normalizePartNumber(data.q);
    const catalogueMatches = catalogueFilterMatches(data.q);
    if (!key) return { query: data.q, references: [], catalogueMatches };
    let references: FilterReference[] = [];
    try {
      const { supabaseAdmin } = await import("../integrations/supabase/client.server");
      const { data: rows, error } = await supabaseAdmin
        .from("filter_cross_references")
        .select(
          "id, part_number, part_brand, compatible_part_number, compatible_brand, filter_type, notes, verified_source, part_number_key",
        )
        .or(`part_number_key.eq.${key},compatible_part_number_key.eq.${key}`)
        .order("compatible_part_number")
        .limit(100);
      if (error) {
        console.error("Filter lookup failed", error.message);
        return { query: data.q, references: [], catalogueMatches, error: LOOKUP_UNAVAILABLE };
      }
      // A record matched on its alternative is shown the other way round, so the searched part comes first.
      references = (rows ?? []).map((row) => {
        const searchedIsSource = row.part_number_key === key;
        return {
          id: row.id,
          partNumber: searchedIsSource ? row.part_number : row.compatible_part_number,
          partBrand: searchedIsSource ? row.part_brand : row.compatible_brand,
          compatiblePartNumber: searchedIsSource ? row.compatible_part_number : row.part_number,
          compatibleBrand: searchedIsSource ? row.compatible_brand : row.part_brand,
          filterType: row.filter_type,
          notes: row.notes,
          verifiedSource: row.verified_source,
        };
      });
    } catch (cause) {
      // Missing database configuration or a network failure should leave the page usable
      // and still show catalogue matches, not crash the whole route.
      console.error("Filter lookup unavailable", cause);
      return { query: data.q, references: [], catalogueMatches, error: LOOKUP_UNAVAILABLE };
    }
    return { query: data.q, references, catalogueMatches };
  });
