const MACHINE_ENTRIES = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/machine_tooltips.json')));

const MULTIBLOCKS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/multiblocks.json'))).items;

const MACHINE_TABS = [
  { id: 'machines', icon: 'modern_industrialization:large_steam_boiler', includes: () => true },
  { id: 'generators', icon: 'mekanismgenerators:solar_generator', includes: spec => spec.tab == 'generators' },
  { id: 'boilers', icon: 'modern_industrialization:steel_boiler', includes: spec => spec.tab == 'boilers' },
  { id: 'turbines', icon: 'modern_industrialization:large_steam_boiler', includes: spec => spec.tab == 'turbines' }
];

StartupEvents.registry('creative_mode_tab', event => {
  MACHINE_TABS.forEach(tab => {
    const ids = Object.keys(MACHINE_ENTRIES).filter(id => tab.includes(MACHINE_ENTRIES[id]));
    if (ids.length > 0)
      event
        .create(tab.id)
        .icon(() => tab.icon)
        .content(() => ids);
  });
  event
    .create('multiblocks')
    .icon(() => 'immersiveengineering:diesel_generator')
    .content(() => MULTIBLOCKS);
});
