// priority: 0

const FUEL_BURN_TIMES = {
  'immersiveengineering:coke': 28800,
  'immersivepetroleum:petcoke': 4800,
  'immersivepetroleum:petcoke_block': 43200
};

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.furnace.FurnaceFuelBurnTimeEvent'), event => {
  const burnTime = FUEL_BURN_TIMES[event.itemStack.id];
  if (burnTime !== undefined) {
    event.setBurnTime(burnTime);
  }
});
