StartupEvents.registry('block', event => {
  event
    .create('custommachinery:stone_furnace', 'custommachinery:custom_machine')
    .machine('custommachinery:stone_furnace');
});
