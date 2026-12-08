const PAM_VEGETABLES = {
  type: 'neoforge:difference',
  base: { tag: 'c:foods/vegetable' },
  subtracted: { item: 'minecraft:melon_slice' }
};

const PAM_COOKING = [
  [
    'apple_cider',
    'saucepan',
    'farmersdelight:apple_cider',
    ['minecraft:apple', 'minecraft:apple', 'minecraft:sugar', 'minecraft:glass_bottle']
  ],
  [
    'baked_cod_stew',
    'pot',
    'farmersdelight:baked_cod_stew',
    ['#c:foods/raw_cod', '#c:crops/potato', '#c:eggs', '#c:crops/tomato', 'minecraft:bowl']
  ],
  [
    'beef_stew',
    'pot',
    'farmersdelight:beef_stew',
    ['#c:foods/raw_beef', '#c:crops/carrot', '#c:crops/potato', 'minecraft:bowl']
  ],
  [
    'beetroot_soup',
    'pot',
    'minecraft:beetroot_soup',
    ['#c:crops/beetroot', '#c:crops/beetroot', '#c:crops/beetroot', 'minecraft:bowl']
  ],
  [
    'bone_broth',
    'pot',
    'farmersdelight:bone_broth',
    [
      '#c:bones',
      ['minecraft:glow_berries', '#c:mushrooms', 'minecraft:hanging_roots', 'minecraft:glow_lichen'],
      'minecraft:bowl'
    ]
  ],
  [
    'cabbage_rolls',
    'pot',
    'farmersdelight:cabbage_rolls',
    ['#c:crops/cabbage', ['#c:foods/raw_meat', '#c:foods/safe_raw_fish', '#c:foods/vegetable', '#c:mushrooms']]
  ],
  [
    'chicken_soup',
    'pot',
    'farmersdelight:chicken_soup',
    ['#c:foods/raw_chicken', '#c:crops/carrot', '#c:foods/leafy_green', PAM_VEGETABLES, 'minecraft:bowl']
  ],
  ['cooked_rice', 'pot', 'farmersdelight:cooked_rice', ['#c:crops/rice', 'minecraft:bowl']],
  [
    'dog_food',
    'pot',
    'farmersdelight:dog_food',
    ['minecraft:rotten_flesh', 'minecraft:bone_meal', '#c:foods/raw_meat', '#c:crops/rice', 'minecraft:bowl']
  ],
  [
    'dumplings',
    'pot',
    ['farmersdelight:dumplings', 2],
    [
      '#c:foods/dough',
      '#c:crops/cabbage',
      '#c:crops/onion',
      ['#c:foods/raw_chicken', '#c:foods/raw_pork', '#c:foods/raw_beef', 'minecraft:brown_mushroom']
    ]
  ],
  [
    'fish_stew',
    'pot',
    'farmersdelight:fish_stew',
    ['#c:foods/safe_raw_fish', 'farmersdelight:tomato_sauce', '#c:crops/onion', 'minecraft:bowl']
  ],
  [
    'fried_rice',
    'pot',
    'farmersdelight:fried_rice',
    ['#c:crops/rice', '#c:eggs', '#c:crops/carrot', '#c:crops/onion', 'minecraft:bowl']
  ],
  [
    'glow_berry_custard',
    'pot',
    'farmersdelight:glow_berry_custard',
    ['minecraft:glow_berries', '#c:drinks/milk', '#c:eggs', 'minecraft:sugar', 'minecraft:glass_bottle']
  ],
  [
    'hot_cocoa',
    'saucepan',
    'farmersdelight:hot_cocoa',
    ['#c:drinks/milk', 'minecraft:sugar', 'minecraft:cocoa_beans', 'minecraft:cocoa_beans', 'minecraft:glass_bottle']
  ],
  [
    'mushroom_rice',
    'pot',
    'farmersdelight:mushroom_rice',
    [
      'minecraft:brown_mushroom',
      'minecraft:red_mushroom',
      '#c:crops/rice',
      ['minecraft:carrot', 'minecraft:potato'],
      'minecraft:bowl'
    ]
  ],
  [
    'mushroom_stew',
    'pot',
    'minecraft:mushroom_stew',
    ['minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:bowl']
  ],
  [
    'noodle_soup',
    'pot',
    'farmersdelight:noodle_soup',
    ['#c:foods/pasta', '#c:eggs', 'minecraft:dried_kelp', '#c:foods/raw_pork', 'minecraft:bowl']
  ],
  [
    'onion_soup',
    'pot',
    'farmersdelight:onion_soup',
    ['#c:crops/onion', '#c:crops/onion', '#c:foods/bread', '#c:drinks/milk', 'minecraft:bowl']
  ],
  [
    'pasta_with_meatballs',
    'pot',
    'farmersdelight:pasta_with_meatballs',
    ['pamhc2foodcore:groundbeefitem', '#c:foods/pasta', 'farmersdelight:tomato_sauce', 'minecraft:bowl']
  ],
  [
    'pasta_with_mutton_chop',
    'pot',
    'farmersdelight:pasta_with_mutton_chop',
    ['#c:foods/raw_mutton', '#c:foods/pasta', 'farmersdelight:tomato_sauce', 'minecraft:bowl']
  ],
  [
    'pumpkin_soup',
    'pot',
    'farmersdelight:pumpkin_soup',
    ['farmersdelight:pumpkin_slice', '#c:foods/leafy_green', '#c:foods/raw_pork', '#c:drinks/milk', 'minecraft:bowl']
  ],
  [
    'rabbit_stew',
    'pot',
    'minecraft:rabbit_stew',
    [
      '#c:crops/potato',
      'minecraft:rabbit',
      '#c:crops/carrot',
      ['minecraft:brown_mushroom', 'minecraft:red_mushroom'],
      'minecraft:bowl'
    ]
  ],
  [
    'ratatouille',
    'pot',
    'farmersdelight:ratatouille',
    ['#c:crops/tomato', '#c:crops/onion', '#c:crops/beetroot', PAM_VEGETABLES, 'minecraft:bowl']
  ],
  [
    'squid_ink_pasta',
    'pot',
    'farmersdelight:squid_ink_pasta',
    ['#c:foods/safe_raw_fish', '#c:foods/pasta', '#c:crops/tomato', 'minecraft:ink_sac', 'minecraft:bowl']
  ],
  [
    'stuffed_pumpkin_block',
    'pot',
    'farmersdelight:stuffed_pumpkin_block',
    [
      '#c:crops/rice',
      '#c:crops/onion',
      'minecraft:brown_mushroom',
      '#c:crops/potato',
      '#c:foods/berry',
      PAM_VEGETABLES,
      'minecraft:pumpkin'
    ]
  ],
  ['tomato_sauce', 'saucepan', 'farmersdelight:tomato_sauce', ['#c:crops/tomato', '#c:crops/tomato', 'minecraft:bowl']],
  [
    'vegetable_noodles',
    'pot',
    'farmersdelight:vegetable_noodles',
    ['#c:crops/carrot', '#c:mushrooms', '#c:foods/pasta', '#c:foods/leafy_green', PAM_VEGETABLES, 'minecraft:bowl']
  ],
  [
    'vegetable_soup',
    'pot',
    'farmersdelight:vegetable_soup',
    ['#c:crops/carrot', '#c:crops/potato', '#c:crops/beetroot', '#c:foods/leafy_green', 'minecraft:bowl']
  ]
];

const PAM_CUTTING = [
  ['allium', ['minecraft:magenta_dye', 2], 'minecraft:allium'],
  ['apple_pie', ['farmersdelight:apple_pie_slice', 4], 'farmersdelight:apple_pie'],
  ['azure_bluet', ['minecraft:light_gray_dye', 2], 'minecraft:azure_bluet'],
  ['beef', ['pamhc2foodcore:groundbeefitem', 2], 'minecraft:beef'],
  ['blue_orchid', ['minecraft:light_blue_dye', 2], 'minecraft:blue_orchid'],
  ['brown_mushroom_colony', ['minecraft:brown_mushroom', 5], 'farmersdelight:brown_mushroom_colony'],
  ['cabbage', ['farmersdelight:cabbage_leaf', 2], 'farmersdelight:cabbage'],
  ['cake', ['farmersdelight:cake_slice', 7], 'minecraft:cake'],
  ['chicken', ['farmersdelight:chicken_cuts', 2], 'minecraft:chicken'],
  ['chocolate_pie', ['farmersdelight:chocolate_pie_slice', 4], 'farmersdelight:chocolate_pie'],
  ['cod', ['farmersdelight:cod_slice', 2], 'minecraft:cod'],
  ['cooked_chicken', ['farmersdelight:cooked_chicken_cuts', 2], 'minecraft:cooked_chicken'],
  ['cooked_cod', ['farmersdelight:cooked_cod_slice', 2], 'minecraft:cooked_cod'],
  ['cooked_mutton', ['farmersdelight:cooked_mutton_chops', 2], 'minecraft:cooked_mutton'],
  ['cooked_salmon', ['farmersdelight:cooked_salmon_slice', 2], 'minecraft:cooked_salmon'],
  ['cornflower', ['minecraft:blue_dye', 2], 'minecraft:cornflower'],
  ['dandelion', ['minecraft:yellow_dye', 2], 'minecraft:dandelion'],
  ['ham', ['minecraft:porkchop', 2], 'farmersdelight:ham'],
  ['ink_sac', ['minecraft:black_dye', 2], 'minecraft:ink_sac'],
  ['kelp_roll', ['farmersdelight:kelp_roll_slice', 3], 'farmersdelight:kelp_roll'],
  ['lily_of_the_valley', ['minecraft:white_dye', 2], 'minecraft:lily_of_the_valley'],
  ['melon', ['minecraft:melon_slice', 9], 'minecraft:melon'],
  ['mutton', ['farmersdelight:mutton_chops', 2], 'minecraft:mutton'],
  ['orange_tulip', ['minecraft:orange_dye', 2], 'minecraft:orange_tulip'],
  ['oxeye_daisy', ['minecraft:light_gray_dye', 2], 'minecraft:oxeye_daisy'],
  ['pink_tulip', ['minecraft:pink_dye', 2], 'minecraft:pink_tulip'],
  ['poppy', ['minecraft:red_dye', 2], 'minecraft:poppy'],
  ['porkchop', ['farmersdelight:bacon', 2], 'minecraft:porkchop'],
  ['pumpkin', ['farmersdelight:pumpkin_slice', 4], 'minecraft:pumpkin'],
  ['pumpkin_pie', ['farmersdelight:pumpkin_pie_slice', 4], 'minecraft:pumpkin_pie'],
  ['red_mushroom_colony', ['minecraft:red_mushroom', 5], 'farmersdelight:red_mushroom_colony'],
  ['red_tulip', ['minecraft:red_dye', 2], 'minecraft:red_tulip'],
  ['rice_panicle', 'farmersdelight:rice', 'farmersdelight:rice_panicle'],
  ['salmon', ['farmersdelight:salmon_slice', 2], 'minecraft:salmon'],
  ['smoked_ham', ['minecraft:cooked_porkchop', 2], 'farmersdelight:smoked_ham'],
  [
    'sweet_berry_cheesecake',
    ['farmersdelight:sweet_berry_cheesecake_slice', 4],
    'farmersdelight:sweet_berry_cheesecake'
  ],
  ['tag_dough', 'farmersdelight:raw_pasta', '#c:foods/dough'],
  ['torchflower', ['minecraft:orange_dye', 2], 'minecraft:torchflower'],
  ['white_tulip', ['minecraft:light_gray_dye', 2], 'minecraft:white_tulip'],
  ['wild_beetroots', 'minecraft:beetroot_seeds', 'farmersdelight:wild_beetroots'],
  ['wild_cabbages', 'farmersdelight:cabbage_seeds', 'farmersdelight:wild_cabbages'],
  ['wild_carrots', 'minecraft:carrot', 'farmersdelight:wild_carrots'],
  ['wild_onions', 'farmersdelight:onion', 'farmersdelight:wild_onions'],
  ['wild_potatoes', 'minecraft:potato', 'farmersdelight:wild_potatoes'],
  ['wild_rice', 'farmersdelight:rice', 'farmersdelight:wild_rice'],
  ['wild_tomatoes', 'farmersdelight:tomato_seeds', 'farmersdelight:wild_tomatoes'],
  ['wither_rose', ['minecraft:black_dye', 2], 'minecraft:wither_rose']
];

const PAM_ITEM_SWAPS = {
  'nuclearcraftneohaul:milk_chocolate': 'pamhc2foodcore:chocolatebaritem',
  'nuclearcraftneohaul:marshmallow': 'pamhc2foodcore:marshmellowsitem'
};

const PAM_SWAP_RECIPES = [
  'nuclearcraftneohaul:ingot_former/milk_chocolate',
  'nuclearcraftneohaul:ingot_former/marshmallow',
  'nuclearcraftneohaul:melter/milk_chocolate_from_',
  'nuclearcraftneohaul:melter/marshmallow_from_'
];

function addPamRecipe(id, tool, result, ingredients) {
  addRecipe(id, {
    type: 'minecraft:crafting_shapeless',
    ingredients: ['#c:tool_' + tool].concat(ingredients).map(ingredient),
    result: stack(result)
  });
}

function swapItems(node, replace) {
  if (Array.isArray(node)) return node.map(child => swapItems(child, replace));
  if (node === null || typeof node !== 'object') return node;
  return Object.keys(node).reduce((swapped, key) => {
    swapped[key] = key === 'item' && replace[node[key]] ? replace[node[key]] : swapItems(node[key], replace);
    return swapped;
  }, {});
}

ServerEvents.recipes(event => {
  PAM_COOKING.forEach(row => addPamRecipe('farmersdelight:cooking/' + row[0], row[1], row[2], row[3]));
  PAM_CUTTING.forEach(row => addPamRecipe('farmersdelight:cutting/' + row[0], 'cuttingboard', row[1], [row[2]]));

  const found = readRecipes(event, { or: PAM_SWAP_RECIPES.map(id => ({ id: id })) });
  const rewrites = Object.keys(found).map(id => ({ id: id, json: swapItems(found[id], PAM_ITEM_SWAPS) }));
  replaceRecipes(event, rewrites, []);
});
