const CHAIN_RINGS = {
  steel: {
    count: 3,
    craft: 'modern_industrialization:vanilla_recipes/chains',
    packer: 'modern_industrialization:vanilla_recipes/packer/chains'
  },
  iron: {
    count: 1,
    craft: 'kubejs:chain_from_iron_rings',
    packer: 'kubejs:packer/chain_from_iron_rings'
  }
};

ServerEvents.recipes(event => {
  event.remove({ id: 'create:crafting/appliances/chain_from_zinc' });
  event.remove({ id: 'minecraft:chain' });

  Object.keys(CHAIN_RINGS).forEach(metal => {
    const ring = `modern_industrialization:${metal}_ring`;

    crafting.shaped(CHAIN_RINGS[metal].craft, {
      pattern: [' R ', ' R ', ' R '],
      key: { R: ring },
      out: ['minecraft:chain', CHAIN_RINGS[metal].count]
    });

    mi.packer(CHAIN_RINGS[metal].packer, {
      eu: 2,
      duration: 100,
      items: [[ring, 3]],
      out: [['minecraft:chain', CHAIN_RINGS[metal].count]]
    });
  });
});
