// First-run foods. All are estimates the user should adjust to their portions.
const F = (id, name, preset, kcal, protein, flags = {}) => ({ id, name, preset, kcal, protein, ...flags });

const FOODS = [
  F('seed-sadza', 'Sadza', '1 plate', 330, 7, { isFilling: true }),
  F('seed-beef-stew', 'Beef stew', '1 plate', 320, 38, { isFilling: true }),
  F('seed-muriwo', 'Muriwo (greens)', '1 cup', 70, 3),
  F('seed-egg', 'Egg', '1 large', 72, 6),
  F('seed-bread', 'Bread', '1 slice', 80, 3),
  F('seed-milk', 'Milk', '1 cup', 150, 8),
  F('seed-chicken', 'Grilled chicken', '1 portion', 250, 46, { isFilling: true }),
  F('seed-rice', 'Rice', '1 cup cooked', 205, 4),
  F('seed-school-burger', 'School burger', '1 burger', 610, 32),
  F('seed-juice', 'Juice', '1 cup', 110, 1),
  F('seed-protein-shake', 'Protein shake', '1 shake', 200, 36),
  F('seed-chips', 'Chips', '1 small packet', 210, 2, { isSnack: true, isPackaged: true }),
  F('seed-biscuits', 'Biscuits', '4 biscuits', 190, 2, { isSnack: true, isPackaged: true }),
  F('seed-popcorn', 'Popcorn', '1 bowl', 150, 3, { isSnack: true })
];

export function seedFoods(now = Date.now()) {
  return FOODS.map((f) => ({
    id: f.id,
    name: f.name,
    baseKcal: f.kcal,
    baseProtein: f.protein,
    presets: [{ id: 'base', name: f.preset, multiplier: 1 }],
    isFilling: !!f.isFilling,
    isFavourite: false,
    isSnack: !!f.isSnack,
    isPackaged: !!f.isPackaged,
    isEstimate: true,
    createdAt: now,
    updatedAt: now,
    deletedAt: null
  }));
}

export function seedMeals(now = Date.now()) {
  return [
    {
      id: 'seed-usual-dinner',
      name: 'Usual dinner',
      items: [
        { foodId: 'seed-sadza', presetId: 'base', servings: 1 },
        { foodId: 'seed-beef-stew', presetId: 'base', servings: 1 },
        { foodId: 'seed-muriwo', presetId: 'base', servings: 1 }
      ],
      createdAt: now,
      deletedAt: null
    },
    {
      id: 'seed-school-lunch',
      name: 'School lunch',
      items: [
        { foodId: 'seed-school-burger', presetId: 'base', servings: 1 },
        { foodId: 'seed-juice', presetId: 'base', servings: 1 }
      ],
      createdAt: now,
      deletedAt: null
    }
  ];
}
