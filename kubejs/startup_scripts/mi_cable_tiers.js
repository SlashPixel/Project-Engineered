const MI_CABLE_TIERS = [
  { id: 't_iv', short: 'T-IV', long: 'Tier IV', eu: 131072, color: 0x2aa198 },
  { id: 't_v', short: 'T-V', long: 'Tier V', eu: 1048576, color: 0x3c78d8 },
  { id: 't_vi', short: 'T-VI', long: 'Tier VI', eu: 8388608, color: 0x8e5bd0 },
  { id: 't_vii', short: 'T-VII', long: 'Tier VII', eu: 67108864, color: 0xd05ba8 },
  { id: 't_viii', short: 'T-VIII', long: 'Tier VIII', eu: 536870912, color: 0xe8913a },
  { id: 't_ix', short: 'T-IX', long: 'Tier IX', eu: 4294967296, color: 0xd8413a }
];

MIRegistrationEvents.registerCableTiers(event => {
  MI_CABLE_TIERS.forEach(tier => {
    event.register(tier.id, tier.short, tier.long, tier.eu, `modern_industrialization:${tier.id}_machine_hull`);
  });
});

MIMachineEvents.registerHatches(event => {
  MI_CABLE_TIERS.forEach(tier => event.energy(tier.id));
});

MIMaterialEvents.addMaterials(event => {
  MI_CABLE_TIERS.forEach(tier => {
    event.createMaterial(`${tier.short} Conductor`, `${tier.id}_conductor`, tier.color, builder => {
      builder
        .materialSet('metallic')
        .addParts('wire')
        .cable(tier.id)
        .machineCasing(`${tier.short} Machine Hull`, `${tier.id}_machine_hull`);
    });
  });
});
