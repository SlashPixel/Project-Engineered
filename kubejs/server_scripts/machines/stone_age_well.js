const STONE_AGE_WELL = 'custommachinery:stone_age_well';

const STONE_AGE_WELL_KEYS = {
  B: ['#minecraft:stone_bricks'],
  F: ['#minecraft:wooden_fences'],
  P: ['#minecraft:planks']
};

const STONE_AGE_WELL_SHAFT = [' BB ', 'B  B', 'B  B', ' BB '];
const STONE_AGE_WELL_RING = ['BBBB', 'B  B', 'B  B', 'BmBB'];
const STONE_AGE_WELL_FENCE = ['F  F', '    ', '    ', 'F  F'];
const STONE_AGE_WELL_ROOF = ['PPPP', 'PPPP', 'PPPP', 'PPPP'];

const STONE_AGE_WELL_TIERS = JSON.parse(JsonIO.toString(JsonIO.read('kubejs/config/water_rates.json'))).stoneAgeWell;

function stoneAgeWellPattern(depth) {
  return Array.from({ length: depth }, () => STONE_AGE_WELL_SHAFT).concat([
    STONE_AGE_WELL_RING,
    STONE_AGE_WELL_FENCE,
    STONE_AGE_WELL_FENCE,
    STONE_AGE_WELL_ROOF
  ]);
}

ServerEvents.recipes(() => {
  crafting.shaped('stone_age_well', {
    pattern: ['PSP', 'B B', 'BBB'],
    key: { P: '#minecraft:planks', S: 'minecraft:string', B: 'minecraft:stone_bricks' },
    out: machineItem('stone_age_well')
  });

  STONE_AGE_WELL_TIERS.forEach((tier, index) => {
    cm.builder(STONE_AGE_WELL, 20)
      .priority(index + 1)
      .requireStructure(stoneAgeWellPattern(tier.depth), STONE_AGE_WELL_KEYS)
      .produceFluid(Fluid.of('minecraft:water', tier.rate))
      .resetOnError()
      .id(`kubejs:stone_age_well/depth_${tier.depth}`);
  });
});
