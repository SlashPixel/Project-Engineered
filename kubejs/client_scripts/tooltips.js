const DECOR_FURNACE_ITEMS = ['kubejs:decor_furnace', 'kubejs:decor_smoker', 'kubejs:decor_blast_furnace'];
const BRONZE_MACHINE_ITEMS = ['kubejs:bronze_macerator', 'kubejs:bronze_furnace'];
const MACHINE_ITEM = 'custommachinery:custom_machine_item';
const RAIN_BARREL_RATES = { clear: 20, rain: 200 };
const WELL_RATES = [
  [4, 25],
  [8, 50],
  [12, 75],
  [16, 100]
];

const rainBarrelTooltip = () => [
  Text.translate('tooltip.kubejs.rain_barrel.produces', RAIN_BARREL_RATES.clear).gray(),
  Text.translate('tooltip.kubejs.rain_barrel.boosted', RAIN_BARREL_RATES.rain).gray()
];

const wellTooltip = () => WELL_RATES.map(rate => Text.translate('tooltip.kubejs.well.depth', rate[0], rate[1]).gray());

ItemEvents.modifyTooltips(event => {
  event.add(DECOR_FURNACE_ITEMS, [Text.translate('tooltip.kubejs.decor_furnace').gray()]);
  event.add(
    ['create:crushing_wheel', 'create:millstone', 'create:encased_fan', 'create:mechanical_press'],
    [Text.translate('tooltip.kubejs.no_functionality').gray()]
  );
  event.add(BRONZE_MACHINE_ITEMS, [Text.translate('tooltip.kubejs.crafting_component_machine').gray()]);
  event.add('kubejs:stone_age_well', wellTooltip());
});

ItemEvents.dynamicTooltips(MACHINE_ITEM, event => {
  const components = String(event.item.componentString);
  if (components.includes('custommachinery:rain_barrel')) event.add(rainBarrelTooltip());
  if (components.includes('custommachinery:stone_age_well')) event.add(wellTooltip());
});
