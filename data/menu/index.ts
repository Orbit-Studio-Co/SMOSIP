import type { MenuItem } from "@/types/menu";
import { coffee } from "./coffee";
import { icedCoffee } from "./iced-coffee";
import { tea } from "./tea";
import { refreshers } from "./refreshers";
import { milkshakes } from "./milkshakes";
import { smoothies } from "./smoothies";
import { cakes } from "./cakes";
import { bakery } from "./bakery";
import { artisanBread } from "./artisan-bread";
import { breakfast } from "./breakfast";
import { lightMeals } from "./light-meals";
import { desserts } from "./desserts";

export const allMenuItems: MenuItem[] = [
  ...coffee,
  ...icedCoffee,
  ...tea,
  ...refreshers,
  ...milkshakes,
  ...smoothies,
  ...cakes,
  ...bakery,
  ...artisanBread,
  ...breakfast,
  ...lightMeals,
  ...desserts,
];

export {
  coffee,
  icedCoffee,
  tea,
  refreshers,
  milkshakes,
  smoothies,
  cakes,
  bakery,
  artisanBread,
  breakfast,
  lightMeals,
  desserts,
};
