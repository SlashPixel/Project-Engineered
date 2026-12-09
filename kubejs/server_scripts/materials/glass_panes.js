const PANE_COLORS = [
  'black',
  'blue',
  'brown',
  'cyan',
  'gray',
  'green',
  'light_blue',
  'light_gray',
  'lime',
  'magenta',
  'orange',
  'pink',
  'purple',
  'red',
  'white',
  'yellow'
];

function cutPanes(id, glass, pane) {
  mi.cutting_machine(id, {
    eu: 2,
    duration: 100,
    items: [[glass, 6]],
    fluids: [['modern_industrialization:lubricant', 1]],
    out: [[pane, 32]]
  });
}

ServerEvents.recipes(() => {
  cutPanes(
    'modern_industrialization:vanilla_recipes/cutting_machine/glass_panes',
    'minecraft:glass',
    'minecraft:glass_pane'
  );

  PANE_COLORS.forEach(color => {
    cutPanes(
      `modern_industrialization:dyes/${color}/cutting_machine/glass_pane`,
      `minecraft:${color}_stained_glass`,
      `minecraft:${color}_stained_glass_pane`
    );
  });
});
