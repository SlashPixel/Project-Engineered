const WEATHERING = [
  ['industrial_iron_block', 'weathered_iron_block'],
  ['industrial_iron_window', 'weathered_iron_window'],
  ['industrial_iron_window_pane', 'weathered_iron_window_pane']
];

ServerEvents.recipes(() => {
  WEATHERING.forEach(pair => {
    mi.mixer(`mixer/${pair[1]}`, {
      eu: 2,
      duration: 100,
      items: [[`create:${pair[0]}`, 1]],
      fluids: [['minecraft:water', 100]],
      out: [[`create:${pair[1]}`, 1]]
    });
  });
});
