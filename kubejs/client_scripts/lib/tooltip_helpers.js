// priority: 1000
function formatNumber(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function machineTooltip(spec) {
  const separator = Text.translate('tooltip.kubejs.separator').darkGray();
  return [
    Text.translate('tooltip.kubejs.machine.type', Text.translate(`tooltip.kubejs.kind.${spec.kind}`)).gray(),
    Text.translate('tooltip.kubejs.machine.size', Text.translate(`tooltip.kubejs.form.${spec.form}`)).gray(),
    separator,
    Text.translate('tooltip.kubejs.output', formatNumber(spec.eu), formatNumber(spec.fe)).gray(),
    separator,
    Text.translate(`tooltip.kubejs.paragraph.${spec.paragraph}`).gray(),
    separator
  ];
}
