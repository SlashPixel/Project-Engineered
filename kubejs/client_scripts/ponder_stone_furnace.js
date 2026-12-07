Ponder.registry(event => {
  const BlockProps = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties');
  const brick = Block.getBlock('minecraft:stone_bricks').defaultBlockState();
  const campfire = Block.getBlock('minecraft:campfire').defaultBlockState();
  const furnace = Block.getBlock('minecraft:furnace').defaultBlockState().cycle(BlockProps.LIT);

  const hopper = turns => {
    let state = Block.getBlock('minecraft:hopper').defaultBlockState();
    for (let i = 0; i < turns; i++) state = state.cycle(BlockProps.FACING_HOPPER);
    return state;
  };

  const RING = [
    [1, 2, 1],
    [3, 2, 1],
    [1, 2, 2],
    [3, 2, 2],
    [1, 2, 3],
    [2, 2, 3],
    [3, 2, 3]
  ];
  const ROOF = [
    [2, 3, 1],
    [1, 3, 2],
    [3, 3, 2],
    [2, 3, 3]
  ];

  const builder = event.create('custommachinery:stone_furnace');

  builder.scene('stone_furnace', 'Building the Stone Furnace', (scene, util) => {
    const place = (x, y, z, state) => {
      scene.world.setBlock([x, y, z], state, false);
      scene.world.showSection(util.select.position(x, y, z), Direction.DOWN);
    };

    scene.showBasePlate();
    scene.idle(20);

    for (let x = 1; x <= 3; x++) {
      for (let z = 1; z <= 3; z++) place(x, 1, z, brick);
    }
    scene.idle(40);

    place(2, 2, 2, furnace);
    RING.forEach(pos => place(pos[0], 2, pos[2], brick));
    scene.idle(40);

    ROOF.forEach(pos => place(pos[0], 3, pos[2], brick));
    place(2, 3, 2, campfire);
    scene.idle(60);
  });

  builder.scene('stone_furnace_hoppers', 'Automating the Stone Furnace', (scene, util) => {
    const place = (x, y, z, state) => {
      scene.world.setBlock([x, y, z], state, false);
      scene.world.showSection(util.select.position(x, y, z), Direction.DOWN);
    };

    scene.showBasePlate();
    scene.idle(10);

    for (let x = 1; x <= 3; x++) {
      for (let z = 1; z <= 3; z++) place(x, 1, z, brick);
    }
    place(2, 2, 2, furnace);
    RING.forEach(pos => place(pos[0], 2, pos[2], brick));
    ROOF.forEach(pos => place(pos[0], 3, pos[2], brick));
    place(2, 3, 2, campfire);
    scene.idle(130);

    scene.world.setBlock([1, 2, 2], hopper(4), true);
    scene.idle(100);

    scene.world.setBlock([3, 2, 2], hopper(3), true);
    scene.idle(100);

    scene.world.setBlock([2, 2, 3], hopper(1), true);
    scene.idle(110);
  });
});
