export type ProductPrice = {
  id: string;
  name: string;
  unit: "kg" | "ton" | "liter";
  price: number;
};

export const productPrices: ProductPrice[] = [
  {
    id: "grain",
    name: "Зерновые культуры",
    unit: "ton",
    price: 14500,
  },
  {
    id: "legumes",
    name: "Зернобобовые культуры",
    unit: "ton",
    price: 22000,
  },
  {
    id: "oilseeds",
    name: "Масличные культуры",
    unit: "ton",
    price: 31000,
  },
  {
    id: "sugar-beet",
    name: "Сахарная свёкла",
    unit: "ton",
    price: 4200,
  },
  {
    id: "milk",
    name: "Сырое молоко",
    unit: "liter",
    price: 38,
  },
  {
    id: "agro-raw",
    name: "Сельскохозяйственное сырьё",
    unit: "ton",
    price: 18000,
  },
];

export const deliveryRates = {
  pickup: {
    label: "Самовывоз",
    coefficient: 1,
    fixed: 0,
  },
  company: {
    label: "Доставка транспортом компании",
    coefficient: 1.08,
    fixed: 12000,
  },
  custom: {
    label: "Индивидуальные условия",
    coefficient: 1.03,
    fixed: 5000,
  },
};

export type DeliveryType = keyof typeof deliveryRates;
