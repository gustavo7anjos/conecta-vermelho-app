export interface HealthUnit {
  id: string;
  name: string;
  category: string;
  neighborhood: string;
  latitude: number;
  longitude: number;
  demo: boolean;
}
// These are deliberately fictional map demonstrations, never actual care destinations.
export const healthUnits: HealthUnit[] = [
  {
    id: "demo-ubs",
    name: "Unidade demonstrativa — UBS",
    category: "UBS",
    neighborhood: "Centro",
    latitude: -19.9245,
    longitude: -43.9352,
    demo: true,
  },
  {
    id: "demo-cta",
    name: "Unidade demonstrativa — CTA",
    category: "CTA",
    neighborhood: "Santa Efigênia",
    latitude: -19.9276,
    longitude: -43.9194,
    demo: true,
  },
  {
    id: "demo-sae",
    name: "Unidade demonstrativa — SAE",
    category: "SAE",
    neighborhood: "Savassi",
    latitude: -19.9395,
    longitude: -43.9353,
    demo: true,
  },
  {
    id: "demo-pep",
    name: "Unidade demonstrativa — PrEP / PEP",
    category: "PrEP / PEP",
    neighborhood: "Pampulha",
    latitude: -19.861,
    longitude: -43.973,
    demo: true,
  },
];
