StartupEvents.registry('fluid', event => {
  event.create('liquid_mortar', 'thick').tint(0x8c8a84).noBlock();
  const citrusJuice = event.create('citrus_juice', 'thin').tint(0xf2d43a).noBlock();
  citrusJuice.bucketItem.containerItem('minecraft:bucket');
});
