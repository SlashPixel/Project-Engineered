ServerEvents.recipes(() => {
  mi.assembler('assembler/crushing_wheel', {
    eu: 8,
    duration: 200,
    items: [
      ['create:andesite_alloy', 16],
      ['#minecraft:planks', 4],
      ['#c:stones', 1]
    ],
    out: [['create:crushing_wheel', 2]]
  });

  mi.assembler('assembler/wand_of_symmetry', {
    eu: 8,
    duration: 200,
    items: [
      ['#c:glass_blocks', 3],
      ['#c:ender_pearls', 1],
      ['create:precision_mechanism', 1],
      ['#c:ingots/brass', 1],
      ['#c:obsidians', 1]
    ],
    out: [['create:wand_of_symmetry', 1]]
  });

  mi.assembler('assembler/extendo_grip', {
    eu: 8,
    duration: 200,
    items: [
      ['#c:ingots/brass', 1],
      ['create:precision_mechanism', 1],
      ['#c:rods/wooden', 6],
      ['create:brass_hand', 1]
    ],
    out: [['create:extendo_grip', 1]]
  });

  mi.assembler('assembler/potato_cannon', {
    eu: 8,
    duration: 200,
    items: [
      ['create:andesite_alloy', 1],
      ['create:precision_mechanism', 1],
      ['create:fluid_pipe', 3],
      ['#c:ingots/copper', 2]
    ],
    out: [['create:potato_cannon', 1]]
  });
});
