const FLOUR = 'create:wheat_flour';
const DOUGH = 'create:dough';

const CEREALS_WITHOUT_WHEAT = ['amaranth', 'barley', 'corn', 'millet', 'oat', 'quinoa', 'rice', 'rye'];

const GROUND_MEATS = [
  { name: 'beef', in: '#c:rawbeef', out: 'pamhc2foodcore:groundbeefitem' },
  { name: 'chicken', in: '#c:rawchicken', out: 'pamhc2foodcore:groundchickenitem' },
  { name: 'fish', in: '#c:fishes', out: 'pamhc2foodcore:groundfishitem' },
  { name: 'mutton', in: '#c:rawmutton', out: 'pamhc2foodcore:groundmuttonitem' },
  { name: 'pork', in: '#c:rawpork', out: 'pamhc2foodcore:groundporkitem' },
  { name: 'rabbit', in: '#c:rawrabbit', out: 'pamhc2foodcore:groundrabbititem' }
];

const ITEM_SWAPS = {
  'nuclearcraftneohaul:flour': FLOUR,
  'pneumaticcraft:wheat_flour': FLOUR,
  'pamhc2foodcore:doughitem': DOUGH
};

const SWAPPED_RECIPES = [
  'nuclearcraftneohaul:manufactory/flour',
  'nuclearcraftneohaul:pressurizer/graham_cracker',
  'oritech:centrifuge/fluid/compat/pneumaticcraft/dough',
  'pamhc2foodcore:doughitem_x2'
];

const DOUGH_YIELDS = {
  'modern_industrialization:compat/create/mixer/dough': 2,
  'oritech:centrifuge/fluid/compat/create/dough': 2,
  'pamhc2foodcore:doughitem_x2': 1
};

function swapBakingItems(json) {
  let text = JSON.stringify(json);
  Object.keys(ITEM_SWAPS).forEach(from => {
    text = text.split('"' + from + '"').join('"' + ITEM_SWAPS[from] + '"');
  });
  return JSON.parse(text);
}

function setDoughYield(node, count) {
  if (Array.isArray(node)) {
    node.forEach(child => setDoughYield(child, count));
  } else if (node && typeof node == 'object') {
    if (node.id == DOUGH || node.item == DOUGH) {
      if (node.count !== undefined) node.count = count;
      if (node.amount !== undefined) node.amount = count;
    }
    Object.keys(node).forEach(key => setDoughYield(node[key], count));
  }
  return node;
}

ServerEvents.recipes(event => {
  hp.grinding('grinding/cereal_to_flour', {
    in: '#c:flour_plants',
    out: FLOUR,
    time: 12
  });

  hp.grinding('grinding/cocoa_powder', {
    in: '#c:crops/cocoabeans',
    out: 'pamhc2foodcore:cocoapowderitem',
    time: 8
  });

  CEREALS_WITHOUT_WHEAT.forEach(cereal =>
    mi.macerator('macerator/' + cereal + '_to_flour', {
      eu: 2,
      duration: 100,
      items: [['#c:flour_plants/' + cereal, 1]],
      out: [
        [FLOUR, 1],
        [FLOUR, 2, 0.25]
      ]
    })
  );

  GROUND_MEATS.forEach(meat => {
    hp.grinding('grinding/ground_' + meat.name, {
      in: meat.in,
      out: [meat.out, 2],
      time: 8
    });

    mi.macerator('macerator/ground_' + meat.name, {
      eu: 2,
      duration: 100,
      items: [[meat.in, 1]],
      out: [[meat.out, 2]]
    });
  });

  const rewrites = [];
  SWAPPED_RECIPES.concat(Object.keys(DOUGH_YIELDS))
    .filter((id, index, ids) => ids.indexOf(id) == index)
    .forEach(id => {
      let json = readRecipes(event, { id: id })[id];
      if (!json) return;
      json = swapBakingItems(json);
      if (DOUGH_YIELDS[id] !== undefined) json = setDoughYield(json, DOUGH_YIELDS[id]);
      rewrites.push({ id: id, json: json });
    });
  replaceRecipes(event, rewrites, []);
});
