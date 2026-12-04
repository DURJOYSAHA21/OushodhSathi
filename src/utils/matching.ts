import type { MedicineMatch, MedicineRecord } from '../types';

/**
 * Generates candidate medicine matches using qualitative match indicators
 * instead of arbitrary similarity probability scores.
 */
export function findCandidateMedicines(
  query: string,
  catalogue: MedicineRecord[]
): MedicineMatch[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return catalogue.slice(0, 4).map((medicine, idx) => ({
      medicine,
      quality: idx === 0 ? 'Strong match' : 'Review required',
      matchReason: 'Sample catalogue candidate shown for review',
    }));
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { medicine: MedicineRecord; hits: number; exactBrand: boolean }[] = [];

  for (const med of catalogue) {
    const haystack = [
      med.brandName,
      med.brandNameBn,
      med.genericName,
      med.strength,
      med.dosageForm,
      ...med.keywords,
    ]
      .join(' ')
      .toLowerCase();

    const exactBrand =
      med.brandName.toLowerCase().includes(normalized) ||
      med.genericName.toLowerCase().includes(normalized);

    let hits = 0;
    for (const token of tokens) {
      if (haystack.includes(token)) hits += 1;
    }

    if (exactBrand || hits > 0) {
      scored.push({ medicine: med, hits, exactBrand });
    }
  }

  if (scored.length === 0) {
    // Provide close-family or illustrative fallback candidates requiring manual review
    return catalogue.slice(0, 3).map((medicine) => ({
      medicine,
      quality: 'Review required',
      matchReason: `No direct match for "${query}" — manual pharmacist check required`,
    }));
  }

  scored.sort((a, b) => {
    if (a.exactBrand !== b.exactBrand) return a.exactBrand ? -1 : 1;
    return b.hits - a.hits;
  });

  return scored.map(({ medicine, hits, exactBrand }, index) => {
    if ((exactBrand || hits >= tokens.length) && index === 0) {
      return {
        medicine,
        quality: 'Strong match',
        matchReason: 'Matches brand/generic name and strength tokens',
      };
    }
    if (hits >= 1) {
      return {
        medicine,
        quality: 'Review required',
        matchReason: 'Similar brand or different strength — verify packaging & formulation',
      };
    }
    return {
      medicine,
      quality: 'Partial match',
      matchReason: 'Partial keyword overlap — confirm with pharmacist',
    };
  });
}
