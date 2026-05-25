export type MenuCategory =
  | "Espresso"
  | "Boissons à base d'espresso"
  | "Pâtisseries"
  | "Sandwichs"
  | "Boissons Froides";

export interface MenuItem {
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  mention?: string;
  emoji: string;
  bgColor: string;
}

const CATEGORY_STYLE: Record<MenuCategory, { emoji: string; bgColor: string }> = {
  "Espresso":                    { emoji: "☕", bgColor: "#E8CDB5" },
  "Boissons à base d'espresso":  { emoji: "🥛", bgColor: "#F0DCC8" },
  "Pâtisseries":                 { emoji: "🥐", bgColor: "#F5D07A" },
  "Sandwichs":                   { emoji: "🥪", bgColor: "#B9D7A1" },
  "Boissons Froides":            { emoji: "🧊", bgColor: "#80C0B8" },
};

function item(
  category: MenuCategory,
  name: string,
  description: string,
  price: number,
  mention?: string
): MenuItem {
  return { category, name, description, price, mention, ...CATEGORY_STYLE[category] };
}

export const menuItems: MenuItem[] = [
  item("Espresso", "Espresso Simple", "Un shot serré, intense et aromatique, torréfié sur place chaque matin.", 3.50),
  item("Espresso", "Espresso Double", "Double ristretto corsé pour les amateurs de caféine pure, sans compromis.", 4.50),
  item("Espresso", "Espresso Macchiato", "Espresso noisette rehaussé d'une touche de mousse de lait veloutée.", 4.00, "Spécialité maison"),

  item("Boissons à base d'espresso", "Cappuccino", "Espresso, lait vapeur et mousse crémeuse en parts égales — l'équilibre parfait.", 5.50),
  item("Boissons à base d'espresso", "Latte Caramel Artisanal", "Espresso allongé, lait vapeur soyeux et sirop caramel beurre salé fait maison.", 6.50, "Spécial maison"),
  item("Boissons à base d'espresso", "Flat White", "Double ristretto et lait micromousse pour une texture soyeuse et une saveur intense.", 5.50),
  item("Boissons à base d'espresso", "Mocha Chocolat Noir", "Espresso, chocolat noir 70% fondu et lait vapeur — pour les gourmands exigeants.", 6.50, "Spécialité maison"),
  item("Boissons à base d'espresso", "Americano", "Espresso allongé à l'eau chaude filtrée, doux, équilibré et sans amertume.", 4.00),
  item("Boissons à base d'espresso", "Latte Matcha", "Espresso ristretto, lait d'avoine vapeur et poudre de matcha bio du Japon.", 6.50, "Spécial maison"),

  item("Pâtisseries", "Croissant au Beurre", "Feuilleté pur beurre AOP, croustillant en surface et fondant au cœur.", 3.50),
  item("Pâtisseries", "Pain au Chocolat", "Feuilletage généreux garni de deux barres de chocolat noir Valrhona.", 4.00),
  item("Pâtisseries", "Cannelé Bordelais", "Caramélisé en surface, moelleux à cœur et parfumé à la vanille bourbon et au rhum.", 3.50, "Spécialité maison"),
  item("Pâtisseries", "Tarte Citron Meringuée", "Pâte sablée, crème citron jaune vif et meringue italienne légèrement brûlée.", 5.50, "Spécial maison"),
  item("Pâtisseries", "Brownie Noix de Pécan", "Fondant intense au chocolat noir 66% avec éclats de noix de pécan grillées.", 4.50),

  item("Sandwichs", "Club Sandwich Poulet", "Poulet rôti tranché, bacon croustillant, avocat, tomate et mayo maison sur pain de mie brioché.", 9.50),
  item("Sandwichs", "Panini Jambon-Fromage", "Jambon fumé de Parme, emmental AOP fondu et moutarde à l'ancienne sur ciabatta grillée.", 8.50),
  item("Sandwichs", "Bagel Saumon Fumé", "Bagel grillé, cream cheese aux herbes, saumon fumé écossais, câpres et aneth frais.", 11.00, "Spécial maison"),
  item("Sandwichs", "Wrap Végétarien", "Légumes grillés marinés, houmous artisanal, feta de brebis et roquette en tortilla complète.", 8.50),

  item("Boissons Froides", "Cold Brew Vanille", "Infusion froide 18 heures, adoucie d'un filet de vanille bourbon et servie sur glaçons.", 6.00, "Spécialité maison"),
  item("Boissons Froides", "Frappe Caramel Chocolat", "Espresso glacé mixé avec lait entier, sirop caramel et copeaux de chocolat noir.", 7.50, "Spécial maison"),
];

export const featuredItems = menuItems.filter((i) => i.mention);

export const categories: MenuCategory[] = [
  "Espresso",
  "Boissons à base d'espresso",
  "Pâtisseries",
  "Sandwichs",
  "Boissons Froides",
];
