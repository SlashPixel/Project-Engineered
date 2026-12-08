const EBF_COIL_ITEMS = [
  'nichrome_dust',
  'nichrome_ingot',
  'nichrome_plate',
  'nichrome_wire',
  'nichrome_cable',
  'tungsten_wire',
  'tungsten_cable'
];

const EBF_COIL_TIERS = [
  { material: 'nichrome', name: 'Nichrome', eu: 64 },
  { material: 'tungsten', name: 'Tungsten', eu: 512 }
];

StartupEvents.registry('item', event => {
  EBF_COIL_ITEMS.forEach(id => event.create(id).texture(`kubejs:item/generated/${id}`));
});

StartupEvents.registry('block', event => {
  EBF_COIL_TIERS.forEach(tier => {
    const side = `kubejs:block/generated/${tier.material}_coil_side`;
    const top = `kubejs:block/generated/${tier.material}_coil_top`;
    event
      .create(`${tier.material}_coil`)
      .textures({ up: top, down: top, north: side, south: side, east: side, west: side, particle: side })
      .hardness(5)
      .resistance(6)
      .requiresTool()
      .tagBlock('minecraft:mineable/pickaxe');
  });
});

MIMachineEvents.addEbfTiers(event => {
  EBF_COIL_TIERS.forEach(tier => event.add(`kubejs:${tier.material}_coil`, tier.eu, tier.name));
});
