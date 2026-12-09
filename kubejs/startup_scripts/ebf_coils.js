const EBF_COIL_TIERS = [
  { material: 'nichrome', name: 'Nichrome', eu: 64 },
  { material: 'tungsten', name: 'Tungsten', eu: 512 }
];

MIMachineEvents.addEbfTiers(event => {
  EBF_COIL_TIERS.forEach(tier => event.add(`modern_industrialization:${tier.material}_coil`, tier.eu, tier.name));
});
