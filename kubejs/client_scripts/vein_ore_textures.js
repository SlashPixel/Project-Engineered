const VEIN_SAMPLE_TEXTURES = [
  ['pentlandite_ore_sample', 'iron_ore', 'stone', '#B8964A'],
  ['salt_ore_sample', 'iron_ore', 'stone', '#E9E4E0'],
  ['apatite_ore_sample', 'iron_ore', 'stone', '#3FA7A0'],
  ['sulfur_ore_sample', 'iron_ore', 'stone', '#E3D335'],
  ['stibnite_ore_sample', 'iron_ore', 'stone', '#8C93A0'],
  ['pyrite_ore_sample', 'iron_ore', 'stone', '#C8B35A'],
  ['barite_ore_sample', 'iron_ore', 'stone', '#E8E2D4'],
  ['wolframite_ore_sample', 'iron_ore', 'stone', '#4B3F4F']
];

ClientEvents.generateAssets('after_mods', event => {
  VEIN_SAMPLE_TEXTURES.forEach(row => {
    event.texture(
      `projectengineered:block/generated/${row[0]}`,
      recolorOreTexture(
        event,
        `minecraft:block/${row[1]}`,
        `minecraft:block/${row[2]}`,
        paletteFromBase(hexToRgb(row[3]))
      )
    );
  });
});
