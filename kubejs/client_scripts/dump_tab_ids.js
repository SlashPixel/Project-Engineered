ClientEvents.loggedIn(() => {
  const tabs = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').CREATIVE_MODE_TAB;
  const ids = [];
  tabs.keySet().forEach(id => ids.push(String(id)));
  console.info('creative tab ids: ' + ids.join(','));
});
