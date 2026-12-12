const MILK_CHOCOLATE = 'nuclearcraftneohaul:milk_chocolate';
const GLAZE_AMOUNT = 144;

ServerEvents.recipes(event => {
  [
    'productivemetalworks:casting/create/bar_of_chocolate',
    'productivemetalworks:casting/create/chocolate_glazed_berries',
    'productivemetalworks:melting/create/bar_of_chocolate'
  ].forEach(id => event.remove({ id }));

  event
    .custom({
      type: 'productivemetalworks:item_casting',
      cast: { item: 'minecraft:sweet_berries' },
      consume_cast: true,
      fluid: { amount: GLAZE_AMOUNT, fluid: MILK_CHOCOLATE },
      result: { count: 1, id: 'create:chocolate_glazed_berries' }
    })
    .id('kubejs:casting/chocolate_glazed_berries');
});
