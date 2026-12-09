const JERKY_MEATS = ['beef', 'chicken', 'fish', 'mutton', 'pork', 'rabbit'];

ServerEvents.recipes(event => {
  const rewrites = [];

  JERKY_MEATS.forEach(meat => {
    const jerky = 'pamhc2foodcore:' + meat + 'jerkyitem';
    const strips = 'kubejs:salted_' + meat + '_strips';

    const json = readRecipes(event, { id: jerky })[jerky];
    if (json) {
      json.result.id = strips;
      rewrites.push({ id: jerky, json: json });
    }

    hp.drying('drying/' + meat + '_jerky', {
      in: strips,
      out: jerky,
      time: 4000
    });
  });

  replaceRecipes(event, rewrites, []);
});
