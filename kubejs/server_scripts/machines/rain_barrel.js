const RAIN_BARREL_FILL = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/water_rates.json'))).rainBarrel;

ServerEvents.recipes(() => {
  const BARREL = 'custommachinery:rain_barrel';

  crafting.shaped('rain_barrel', {
    pattern: ['P P', 'I I', 'LLL'],
    key: { L: '#minecraft:logs', P: '#minecraft:planks', I: 'minecraft:iron_ingot' },
    out: machineItem('rain_barrel')
  });

  const fill = (weather, amount) =>
    cm
      .builder(BARREL, 20)
      .mustSeeSky()
      .requireWeatherOnMachine(weather)
      .produceFluid(Fluid.of('minecraft:water', amount))
      .resetOnError()
      .id(`kubejs:rain_barrel/${weather}`);

  fill('clear', RAIN_BARREL_FILL.clear);
  ['rain', 'snow', 'thunder'].forEach(weather => fill(weather, RAIN_BARREL_FILL.rain));
});
