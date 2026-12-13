const DECOR_FURNACE_ITEMS = ['kubejs:decor_furnace', 'kubejs:decor_smoker', 'kubejs:decor_blast_furnace'];
const BRONZE_MACHINE_ITEMS = ['kubejs:bronze_macerator', 'kubejs:bronze_furnace'];
const MACHINE_ITEM = 'custommachinery:custom_machine_item';
const WATER_RATES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/water_rates.json')));

const MACHINE_TOOLTIPS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/machine_tooltips.json')));

const CIRCUIT_TIERS = {
  'immersiveengineering:component_electronic_adv': ['electric', 'basic'],
  'modern_industrialization:analog_circuit': ['electric', 'advanced'],
  'oritech:processing_unit': ['atomic', 'basic'],
  'adv_rocketry:basic_circuit': ['atomic', 'advanced'],
  'adv_rocketry:advanced_circuit': ['digital', 'basic'],
  'modern_industrialization:digital_circuit': ['digital', 'advanced'],
  'oritech:advanced_computing_engine': ['intelligence', 'basic'],
  'oritech:super_ai_chip': ['intelligence', 'advanced'],
  'modern_industrialization:processing_unit': ['quantum', 'basic'],
  'modern_industrialization:quantum_circuit': ['quantum', 'advanced']
};

const rainBarrelTooltip = () => [
  Text.translate('tooltip.kubejs.rain_barrel.produces', WATER_RATES.rainBarrel.clear).gray(),
  Text.translate('tooltip.kubejs.rain_barrel.boosted', WATER_RATES.rainBarrel.rain).gray()
];

const wellTooltip = () =>
  WATER_RATES.stoneAgeWell.map(tier => Text.translate('tooltip.kubejs.well.depth', tier.depth, tier.rate).gray());

ItemEvents.modifyTooltips(event => {
  event.add(DECOR_FURNACE_ITEMS, [Text.translate('tooltip.kubejs.decor_furnace').gray()]);
  event.add(
    ['create:crushing_wheel', 'create:millstone', 'create:encased_fan', 'create:mechanical_press'],
    [Text.translate('tooltip.kubejs.no_functionality').gray()]
  );
  event.add(BRONZE_MACHINE_ITEMS, [Text.translate('tooltip.kubejs.crafting_component_machine').gray()]);
  event.add('kubejs:stone_age_well', wellTooltip());
  Object.keys(CIRCUIT_TIERS).forEach(id =>
    event.add(id, [
      Text.translate(
        'tooltip.kubejs.circuit',
        Text.translate(`tooltip.kubejs.age.${CIRCUIT_TIERS[id][0]}`),
        Text.translate(`tooltip.kubejs.circuit.${CIRCUIT_TIERS[id][1]}`)
      ).gold()
    ])
  );
  Object.keys(MACHINE_TOOLTIPS).forEach(id =>
    event.modify(id, tooltip => tooltip.insert(1, machineTooltip(MACHINE_TOOLTIPS[id])))
  );
});

ItemEvents.dynamicTooltips(MACHINE_ITEM, event => {
  const components = String(event.item.componentString);
  if (components.includes('custommachinery:rain_barrel')) event.add(rainBarrelTooltip());
  if (components.includes('custommachinery:stone_age_well')) event.add(wellTooltip());
});
