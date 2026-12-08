const EBF_COIL_COLORS = {
  nichrome: [150, 152, 140],
  tungsten: [135, 96, 173]
};

const EBF_COIL_ITEM_TEXTURES = [
  ['nichrome_dust', 'nichrome', 'cupronickel_dust'],
  ['nichrome_ingot', 'nichrome', 'cupronickel_ingot'],
  ['nichrome_plate', 'nichrome', 'cupronickel_plate'],
  ['nichrome_wire', 'nichrome', 'cupronickel_wire'],
  ['nichrome_cable', 'nichrome', 'cupronickel_wire_magnetic'],
  ['tungsten_wire', 'tungsten', 'cupronickel_wire'],
  ['tungsten_cable', 'tungsten', 'cupronickel_wire_magnetic']
];

ClientEvents.generateAssets('after_mods', event => {
  EBF_COIL_ITEM_TEXTURES.forEach(row => {
    event.texture(
      `kubejs:item/generated/${row[0]}`,
      recolorTexture(event, `modern_industrialization:item/${row[2]}`, paletteFromBase(EBF_COIL_COLORS[row[1]]))
    );
  });
  Object.keys(EBF_COIL_COLORS).forEach(material => {
    ['side', 'top'].forEach(face => {
      event.texture(
        `kubejs:block/generated/${material}_coil_${face}`,
        recolorTexture(
          event,
          `modern_industrialization:block/cupronickel_coil_${face}`,
          paletteFromBase(EBF_COIL_COLORS[material])
        )
      );
    });
  });
});
