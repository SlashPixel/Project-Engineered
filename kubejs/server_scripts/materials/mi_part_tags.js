const MI_PART_TAGS = { wire: 'wires', blade: 'blades' };

const MI_PART_TAG_SKIP = /(^|_)(me|fine|rotary|t_[ivx]+_conductor)$/;

ServerEvents.tags('item', event => {
  Ingredient.of(/^modern_industrialization:[a-z0-9_]+_(wire|blade)$/).itemIds.forEach(id => {
    let match = String(id).match(/^modern_industrialization:([a-z0-9_]+)_(wire|blade)$/);
    if (!match || MI_PART_TAG_SKIP.test(match[1])) return;
    let family = MI_PART_TAGS[match[2]];
    event.add(`c:${family}/${match[1]}`, id);
    event.add(`c:${family}`, id);
  });
});
