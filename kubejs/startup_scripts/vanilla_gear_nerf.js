const NERF = {
  durability: 0.05,
  attackDamage: 0.5,
  protection: 0.5
};

const TOOLS = ['wooden', 'stone', 'iron', 'golden', 'diamond', 'netherite'];
const ARMOR = ['leather', 'chainmail', 'iron', 'golden', 'diamond', 'netherite'];

const RANGED = ['minecraft:bow', 'minecraft:crossbow'];

const GEAR = ['minecraft:turtle_helmet'].concat(RANGED);
TOOLS.forEach(material =>
  ['sword', 'pickaxe', 'axe', 'shovel', 'hoe'].forEach(type => GEAR.push(`minecraft:${material}_${type}`))
);
ARMOR.forEach(material =>
  ['helmet', 'chestplate', 'leggings', 'boots'].forEach(type => GEAR.push(`minecraft:${material}_${type}`))
);

ItemEvents.modification(event => {
  GEAR.forEach(id => {
    const uses = Math.max(1, Math.round(Item.of(id).maxDamage * NERF.durability));
    event.modify(id, item => {
      item.maxDamage = uses;
    });
  });
});

const SCALED = {
  'minecraft:generic.attack_damage': NERF.attackDamage,
  'minecraft:generic.armor': NERF.protection,
  'minecraft:generic.armor_toughness': NERF.protection,
  'minecraft:generic.knockback_resistance': NERF.protection
};

const $AttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier');

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.ItemAttributeModifierEvent'), event => {
  if (GEAR.indexOf(String(event.itemStack.id)) < 0) return;

  event.modifiers.toArray().forEach(entry => {
    const factor = SCALED[String(entry.attribute().unwrapKey().get().location())];
    if (factor === undefined) return;
    const old = entry.modifier();
    event.replaceModifier(
      entry.attribute(),
      new $AttributeModifier(old.id(), old.amount() * factor, old.operation()),
      entry.slot()
    );
  });
});

const $AbstractArrow = Java.loadClass('net.minecraft.world.entity.projectile.AbstractArrow');
const $Player = Java.loadClass('net.minecraft.world.entity.player.Player');

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent'), event => {
  try {
    const source = event.source;
    const arrow = source.directEntity;
    if (!(arrow instanceof $AbstractArrow) || !(source.entity instanceof $Player)) return;

    const weapon = arrow.weaponItem;
    if (weapon === null || weapon === undefined || RANGED.indexOf(String(weapon.id)) < 0) return;

    event.amount = event.amount * NERF.attackDamage;
  } catch (e) {
  }
});
