const WELL_ORIGIN_X = 2;
const WELL_ORIGIN_Z = 2;
const WELL_SIZE = 4;
const WELL_DEPTH = 4;
const GROUND_LAYER = WELL_DEPTH + 1;
const TOP_LAYER = GROUND_LAYER + 3;

function wellScene(scene, util) {
  const Direction = Java.loadClass('net.minecraft.core.Direction');
  const PonderPalette = Java.loadClass('net.createmod.ponder.api.PonderPalette');
  const minX = WELL_ORIGIN_X;
  const minZ = WELL_ORIGIN_Z;
  const maxX = WELL_ORIGIN_X + WELL_SIZE - 1;
  const maxZ = WELL_ORIGIN_Z + WELL_SIZE - 1;
  const controller = util.grid.at(minX + 1, GROUND_LAYER, minZ);
  const showLayer = y => {
    scene.world.showSection(util.select.layer(y), Direction.DOWN);
    scene.idle(5);
  };

  scene.configureBasePlate(0, 0, 8);
  scene.scaleSceneView(0.62);
  scene.showBasePlate();
  scene.idle(10);

  Array.from({ length: WELL_DEPTH }, (_, index) => index + 1).forEach(showLayer);
  scene.idle(10);
  scene.addKeyframe();

  scene.overlay.showOutline(
    PonderPalette.OUTPUT,
    'shaft',
    util.select.fromTo(minX, 1, minZ, maxX, WELL_DEPTH, maxZ),
    60
  );
  scene.idle(70);
  scene.addKeyframe();

  showLayer(GROUND_LAYER);
  scene.idle(5);
  scene.overlay.showOutline(PonderPalette.GREEN, 'controller', util.select.position(controller), 50);
  scene.idle(40);
  scene.addKeyframe();

  [GROUND_LAYER + 1, GROUND_LAYER + 2, TOP_LAYER].forEach(showLayer);
  scene.idle(20);
  scene.addKeyframe();

  scene.overlay.showOutline(PonderPalette.BLUE, 'well', util.select.fromTo(minX, 1, minZ, maxX, TOP_LAYER, maxZ), 80);
  scene.idle(70);
}

Ponder.registry(event => {
  event
    .create('kubejs:stone_age_well')
    .scene('stone_age_well', 'Well: 4-Block Example', 'kubejs:stone_age_well', wellScene);
});
