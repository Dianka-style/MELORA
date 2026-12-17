import juicyTint from "../assets/juicy-tint.png";
import kissBalm from "../assets/kiss-balm.png";
import cloudMist from "../assets/cloud-mist.png";
import dewSerum from "../assets/dew-serum.png";
import softSkin from "../assets/soft-skin.png";
import rosyFlush from "../assets/rosy-flush.png";

export const products = [
  {
    id: 1,
    name: "Ягодный тинт",
    category: "Губы",
    description: "Ягодный тинт с глянцевым эффектом",
    price: 399,
    shade: "Berry Kiss",
    image: juicyTint,
    label: "БЕСТСЕЛЛЕР",
  },
  {
    id: 2,
    name: "Бальзам для губ",
    category: "Губы",
    description: "Питательный бальзам для губ",
    price: 333,
    shade: "Soft Rose",
    image: kissBalm,
    label: "",
  },
  {
    id: 3,
    name: "Мист для лица",
    category: "Уход за кожей",
    description: "Освежающий мист для лица",
    price: 1300,
    shade: "Dewy Glow",
    image: cloudMist,
    label: "НОВИНКА",
  },
  {
    id: 4,
    name: "Сыворотка",
    category: "Уход за кожей",
    description: "Увлажняющая сыворотка",
    price: 1999,
    shade: "Daily Dew",
    image: dewSerum,
    label: "",
  },
  {
    id: 5,
    name: "Крем для лица",
    category: "Уход за кожей",
    description: "Смягчающий крем для лица",
    price: 666,
    shade: "Cloud Cream",
    image: softSkin,
    label: "",
  },
  {
    id: 6,
    name: "Румяна",
    category: "Лицо",
    description: "Нежные кремовые румяна",
    price: 676,
    shade: "Rosy Bloom",
    image: rosyFlush,
    label: "ФАВОРИТ",
  },
];
