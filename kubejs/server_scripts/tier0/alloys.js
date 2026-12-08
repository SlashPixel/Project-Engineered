const ALLOYS = {
  brass: { parts: [2, 1], smelter: ['ingot', 'nugget', 'block'] },
  cupronickel: { parts: [3, 1], mixer: true, smelter: ['ingot', 'nugget', 'block'] },
  soldering_alloy: { parts: [3, 2], mixer: true },
  battery_alloy: { parts: [8, 1], mixer: true, smelter: ['ingot'] }
};

const SMELTER_SCALES = { ingot: [1, 1], nugget: [9, 1], block: [1, 9] };

const BRASS_COPPER = ALLOYS.brass.parts[0];
const BRASS_OUTPUT = ALLOYS.brass.parts[0] + ALLOYS.brass.parts[1];

const IE_SMELTER_OUTPUT = { bronze: 3, brass: BRASS_OUTPUT, invar: 2, constantan: 1 };

function counted(value, count) {
  return { basePredicate: value, count: count };
}

function editRecipe(event, id, edit) {
  const json = readRecipes(event, { id: id })[id];

  if (json === undefined) {
    console.warn(`alloys: missing recipe ${id}`);
    return;
  }

  edit(json);
  delete json['neoforge:conditions'];
  replaceRecipes(event, [{ id: id, json: json }], []);
}

function setMachineAmounts(event, id, parts, inputScale, outputScale) {
  editRecipe(event, id, json => {
    parts.forEach((part, index) => {
      json.item_inputs[index].amount = part * inputScale;
    });
    [].concat(json.item_outputs)[0].amount = (parts[0] + parts[1]) * outputScale;
  });
}

ServerEvents.recipes(event => {
  Object.keys(readRecipes(event, { type: 'immersiveengineering:alloy' })).forEach(id => {
    const alloy = id.replace('immersiveengineering:alloysmelter/', '');
    const output = IE_SMELTER_OUTPUT[alloy];

    if (output === undefined) {
      event.remove({ id: id });
      return;
    }

    editRecipe(event, id, json => {
      if (alloy === 'brass') json.input0 = counted(json.input0, BRASS_COPPER);
      json.result.count = output;
    });
  });

  editRecipe(event, 'immersiveengineering:arcfurnace/alloy_brass', json => {
    json.input = counted(json.input, BRASS_COPPER);
    json.results[0].count = BRASS_OUTPUT;
  });

  Object.keys(ALLOYS).forEach(name => {
    const alloy = ALLOYS[name];

    if (alloy.mixer) {
      ['dust', 'tiny_dust'].forEach(form => {
        setMachineAmounts(event, `modern_industrialization:alloy/mixer/${name}/${form}`, alloy.parts, 1, 1);
      });
    }

    (alloy.smelter || []).forEach(form => {
      const scale = SMELTER_SCALES[form];
      const id = `extended_industrialization:materials/${name}/alloy_smelter/${form}`;
      setMachineAmounts(event, id, alloy.parts, scale[0], scale[1]);
    });
  });

  event.remove({ id: 'create:mixing/brass_ingot' });
  event.remove({ id: 'immersiveengineering:crafting/constantan_mix' });
  event.remove({ id: 'immersiveengineering:crafting/electrum_mix' });
  event.remove({ id: 'modern_industrialization:materials/bronze_dust' });
  event.remove({ id: 'modern_industrialization:materials/bronze_tiny_dust' });

  crafting.shaped('immersiveengineering:crafting/alloybrick', {
    pattern: ['FBF', 'BMB', 'FBF'],
    key: { F: 'modern_industrialization:fire_clay_brick', B: 'minecraft:brick', M: 'kubejs:mortar' },
    out: ['immersiveengineering:alloybrick', 2],
    category: 'misc'
  });
});
