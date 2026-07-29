export type ModelFamily = {
  name: string;
  capacities: string[];
  badge: "NOVO" | "SEMINOVO";
  year: string;
  line: string;
};

export const MODELS: ModelFamily[] = [
  // 2018
  { name: "iPhone XS", capacities: ["64GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2018", line: "XS/XR" },
  { name: "iPhone XS Max", capacities: ["64GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2018", line: "XS/XR" },
  { name: "iPhone XR", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2018", line: "XS/XR" },

  // 2019
  { name: "iPhone 11", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2019", line: "11" },
  { name: "iPhone 11 Pro", capacities: ["64GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2019", line: "11" },
  { name: "iPhone 11 Pro Max", capacities: ["64GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2019", line: "11" },

  // 2020
  { name: "iPhone SE (2ª geração)", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2020", line: "SE" },
  { name: "iPhone 12 mini", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2020", line: "12" },
  { name: "iPhone 12", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2020", line: "12" },
  { name: "iPhone 12 Pro", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2020", line: "12" },
  { name: "iPhone 12 Pro Max", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2020", line: "12" },

  // 2021
  { name: "iPhone 13 mini", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2021", line: "13" },
  { name: "iPhone 13", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2021", line: "13" },
  { name: "iPhone 13 Pro", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2021", line: "13" },
  { name: "iPhone 13 Pro Max", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2021", line: "13" },

  // 2022
  { name: "iPhone SE (3ª geração)", capacities: ["64GB", "128GB", "256GB"], badge: "SEMINOVO", year: "2022", line: "SE" },
  { name: "iPhone 14", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2022", line: "14" },
  { name: "iPhone 14 Plus", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2022", line: "14" },
  { name: "iPhone 14 Pro", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2022", line: "14" },
  { name: "iPhone 14 Pro Max", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2022", line: "14" },

  // 2023
  { name: "iPhone 15", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2023", line: "15" },
  { name: "iPhone 15 Plus", capacities: ["128GB", "256GB", "512GB"], badge: "SEMINOVO", year: "2023", line: "15" },
  { name: "iPhone 15 Pro", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2023", line: "15" },
  { name: "iPhone 15 Pro Max", capacities: ["256GB", "512GB", "1TB"], badge: "SEMINOVO", year: "2023", line: "15" },

  // 2024
  { name: "iPhone 16", capacities: ["128GB", "256GB", "512GB"], badge: "NOVO", year: "2024", line: "16" },
  { name: "iPhone 16 Plus", capacities: ["128GB", "256GB", "512GB"], badge: "NOVO", year: "2024", line: "16" },
  { name: "iPhone 16 Pro", capacities: ["128GB", "256GB", "512GB", "1TB"], badge: "NOVO", year: "2024", line: "16" },
  { name: "iPhone 16 Pro Max", capacities: ["256GB", "512GB", "1TB"], badge: "NOVO", year: "2024", line: "16" },

  // 2025
  { name: "iPhone 17", capacities: ["128GB", "256GB", "512GB"], badge: "NOVO", year: "2025", line: "17" },
  { name: "iPhone Air", capacities: ["128GB", "256GB", "512GB"], badge: "NOVO", year: "2025", line: "17" },
  { name: "iPhone 17 Pro", capacities: ["256GB", "512GB", "1TB"], badge: "NOVO", year: "2025", line: "17" },
  { name: "iPhone 17 Pro Max", capacities: ["256GB", "512GB", "1TB", "2TB"], badge: "NOVO", year: "2025", line: "17" },
];
