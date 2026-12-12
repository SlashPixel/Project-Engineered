const TOME_BOOKS = [
  ['actuallyadditions', 'actuallyadditions:booklet'],
  ['ae2', 'ae2:guide'],
  ['horsepowered', 'horsepowered:guide'],
  ['hostile_neural_industrialization', 'hostile_neural_industrialization:guidebook'],
  ['immersiveengineering', 'immersiveengineering:manual'],
  ['modern_industrialization', 'modern_industrialization:guidebook'],
  ['nuclear_radiation', 'nuclear_radiation:guide_book'],
  ['rftoolsbase', 'rftoolsbase:manual'],
  ['silentgear', 'silentgear:guide_book'],
  ['xnet', 'xnet:xnet_manual'],
  ['yet_another_industrialization', 'yet_another_industrialization:guidebook'],

  ['advancedperipherals', 'patchouli:guide_book', { 'patchouli:book': 'advancedperipherals:manual' }],
  ['appliedcooking', 'patchouli:guide_book', { 'patchouli:book': 'appliedcooking:guide' }],
  ['buildinggadgets2', 'patchouli:guide_book', { 'patchouli:book': 'buildinggadgets2:buildinggadgets2book' }],
  ['enderio', 'patchouli:guide_book', { 'patchouli:book': 'enderio:guide' }],
  ['industrialforegoing', 'patchouli:guide_book', { 'patchouli:book': 'industrialforegoing:industrial_foregoing' }],
  ['extendedcrafting', 'patchouli:guide_book', { 'patchouli:book': 'extendedcrafting:guide' }],
  ['integrateddynamics', 'integrateddynamics:on_the_dynamics_of_integration'],
  ['justdirethings', 'patchouli:guide_book', { 'patchouli:book': 'justdirethings:justdirethingsbook' }],
  ['laserio', 'patchouli:guide_book', { 'patchouli:book': 'laserio:laseriobook' }],
  ['nuclearcraftneohaul', 'patchouli:guide_book', { 'patchouli:book': 'nuclearcraftneohaul:guide' }],
  ['pneumaticcraft', 'patchouli:guide_book', { 'patchouli:book': 'pneumaticcraft:book' }],
  ['productivemetalworks', 'patchouli:guide_book', { 'patchouli:book': 'productivemetalworks:guide' }],

  ['adv_rocketry', 'guideme:guide', { 'guideme:guide_id': 'adv_rocketry:guide' }],
  ['extended_industrialization', 'guideme:guide', { 'guideme:guide_id': 'extended_industrialization:guide' }],
  ['logisticsnetworks', 'guideme:guide', { 'guideme:guide_id': 'logisticsnetworks:guide' }],
  ['replication', 'guideme:guide', { 'guideme:guide_id': 'replication:main' }],

  ['industrialforegoing_manual', 'industrialforegoing:book_manual'],
  ['nuclearcraftneohaul_guideme', 'guideme:guide', { 'guideme:guide_id': 'nuclearcraftneohaul:guide' }]
];

const TOME_GIVEN_KEY = 'pe_starter_tome_given';

function snbtString(value) {
  return '"' + String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
}

function tomeEntry(book) {
  const components = Object.assign({ 'akashictome:defined_mod': book[0] }, book[2] || {});
  const parts = Object.keys(components).map(key => snbtString(key) + ':' + snbtString(components[key]));
  return `{id:${snbtString(book[1])},count:1,components:{${parts.join(',')}}}`;
}

function buildStarterTome() {
  const owner = book => String(book[2] ? book[2][Object.keys(book[2])[0]] : book[1]).split(':')[0];
  const books = TOME_BOOKS.filter(book => Platform.isLoaded(owner(book)) && Item.exists(book[1]));
  return Item.of('akashictome:tome', `[akashictome:tool_content=[${books.map(tomeEntry).join(',')}]]`);
}

PlayerEvents.loggedIn(event => {
  const player = event.player;
  if (player.persistentData.getBoolean(TOME_GIVEN_KEY)) return;
  player.persistentData.putBoolean(TOME_GIVEN_KEY, true);
  player.give(buildStarterTome());
});
