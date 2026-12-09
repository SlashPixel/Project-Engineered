global.EBF_COIL_TIERS = {
  nichrome: { name: 'Nichrome', eu: 64 },
  tungsten: { name: 'Tungsten', eu: 512 }
};

MIMachineEvents.addEbfTiers(event => {
  Object.keys(global.EBF_COIL_TIERS).forEach(material => {
    const tier = global.EBF_COIL_TIERS[material];
    event.add(`modern_industrialization:${material}_coil`, tier.eu, tier.name);
  });
});
