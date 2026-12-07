const STONE_AGE_WELL = 'custommachinery:stone_age_well';
const STONE_AGE_WELL_ITEM =
  'custommachinery:custom_machine_item[custommachinery:machine="custommachinery:stone_age_well"]';

const STONE_AGE_WELL_KEYS = {
  B: ['#minecraft:stone_bricks'],
  F: ['#minecraft:wooden_fences'],
  P: ['#minecraft:planks']
};

const STONE_AGE_WELL_SHAFT = [' BB ', 'B  B', 'B  B', ' BB '];
const STONE_AGE_WELL_RING = ['BBBB', 'B  B', 'B  B', 'BmBB'];
const STONE_AGE_WELL_FENCE = ['F  F', '    ', '    ', 'F  F'];
const STONE_AGE_WELL_ROOF = ['PPPP', 'PPPP', 'PPPP', 'PPPP'];

const STONE_AGE_WELL_TIERS = [
  [4, 25, 1],
  [8, 50, 2],
  [12, 75, 3],
  [16, 100, 4]
];

function stoneAgeWellPattern(depth) {
  return Array.from({ length: depth }, () => STONE_AGE_WELL_SHAFT).concat([
    STONE_AGE_WELL_RING,
    STONE_AGE_WELL_FENCE,
    STONE_AGE_WELL_FENCE,
    STONE_AGE_WELL_ROOF
  ]);
}

ServerEvents.recipes(event => {
  event
    .shaped(STONE_AGE_WELL_ITEM, ['PSP', 'B B', 'BBB'], {
      P: '#minecraft:planks',
      S: 'minecraft:string',
      B: 'minecraft:stone_bricks'
    })
    .id('kubejs:stone_age_well');

  STONE_AGE_WELL_TIERS.forEach(tier => {
    event.recipes.custommachinery
      .custom_machine(STONE_AGE_WELL, 20)
      .priority(tier[2])
      .requireStructure(stoneAgeWellPattern(tier[0]), STONE_AGE_WELL_KEYS)
      .produceFluid(Fluid.of('minecraft:water', tier[1]))
      .resetOnError()
      .id(`kubejs:stone_age_well/depth_${tier[0]}`);
  });
});
