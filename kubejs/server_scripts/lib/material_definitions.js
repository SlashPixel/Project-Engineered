// priority: 900
const BRICKS = [
  { id: 'brick', output: 'minecraft:brick', input: 'minecraft:clay_ball' },
  { id: 'nether_brick', output: 'minecraft:nether_brick', input: 'minecraft:netherrack', count: 4 },
  {
    id: 'fire_clay_brick',
    output: 'modern_industrialization:fire_clay_brick',
    input: 'modern_industrialization:fire_clay_dust'
  },
  { id: 'fire_brick', output: 'productivemetalworks:fire_brick', input: 'productivemetalworks:fire_clay' },
  { id: 'stone_brick', output: 'kubejs:stone_brick', input: 'minecraft:stone', count: 4 }
];

const COKE_FORMS = [
  {
    target: 'immersiveengineering:coal_coke',
    tag: 'c:coal_coke',
    duplicates: ['modern_industrialization:coke', 'ftbmaterials:coal_coke_gem']
  },
  {
    target: 'immersiveengineering:dust_coke',
    tag: 'c:dusts/coal_coke',
    duplicates: ['modern_industrialization:coke_dust', 'ftbmaterials:coal_coke_dust']
  },
  {
    target: 'immersiveengineering:coke',
    tag: 'c:storage_blocks/coal_coke',
    duplicates: ['modern_industrialization:coke_block', 'ftbmaterials:coal_coke_block']
  }
];

function unifyCoke(json) {
  [].concat(json.item_inputs || [], json.item_outputs || []).forEach(entry => {
    COKE_FORMS.forEach(form => {
      if (form.duplicates.indexOf(entry.item) >= 0) entry.item = form.target;
    });
  });
  return json;
}
