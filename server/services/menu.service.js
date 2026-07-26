function toNumberPrice(rawPrice) {
  if (rawPrice == null) return null;
  if (typeof rawPrice === "number") return rawPrice > 1000 ? rawPrice / 100 : rawPrice;
  if (typeof rawPrice === "object") {
    if (typeof rawPrice.value === "number") return toNumberPrice(rawPrice.value);
    if (typeof rawPrice.amount === "number") return toNumberPrice(rawPrice.amount);
  }
  const parsed = parseFloat(rawPrice);
  return Number.isNaN(parsed) ? null : parsed;
}

function resolveIsVeg(item) {
  if (typeof item.isVeg === "boolean") return item.isVeg;
  if (typeof item.veg === "boolean") return item.veg;
  if (typeof item.is_veg === "boolean") return item.is_veg;
  const classifier = item.itemAttribute?.vegClassifier || item.category;
  if (typeof classifier === "string") return classifier.toUpperCase() === "VEG";
  return null;
}

function isMenuItemLike(node) {
  return (
    node &&
    typeof node === "object" &&
    !Array.isArray(node) &&
    (typeof node.name === "string" || typeof node.itemName === "string") &&
    (node.price !== undefined || node.finalPrice !== undefined || node.defaultPrice !== undefined)
  );
}

function normalizeItem(item) {
  return {
    id: String(item.id ?? item.itemId ?? item.menuItemId ?? item.item_id ?? ""),
    name: item.name ?? item.itemName ?? "",
    description: item.description ?? item.desc ?? item.itemAttribute?.description ?? "",
    price: toNumberPrice(item.price ?? item.finalPrice ?? item.defaultPrice),
    isVeg: resolveIsVeg(item),
  };
}

function collectItems(node, results, seenIds) {
  if (!node || typeof node !== "object") return;

  if (Array.isArray(node)) {
    for (const entry of node) collectItems(entry, results, seenIds);
    return;
  }

  if (isMenuItemLike(node)) {
    const normalized = normalizeItem(node);
    if (normalized.id && !seenIds.has(normalized.id)) {
      seenIds.add(normalized.id);
      results.push(normalized);
    }
    return;
  }

  for (const value of Object.values(node)) {
    collectItems(value, results, seenIds);
  }
}

export function simplifyMenu(rawMenu) {
  const results = [];
  collectItems(rawMenu, results, new Set());
  return results;
}
