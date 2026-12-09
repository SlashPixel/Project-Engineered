const ORITECH_PIPE_SWAPS = {
  'oritech:item_pipe': 'modern_industrialization:item_pipe',
  'oritech:fluid_pipe': 'modern_industrialization:fluid_pipe',
  'oritech:energy_pipe': 'modern_industrialization:cupronickel_cable'
};

ServerEvents.recipes(event => {
  Object.keys(ORITECH_PIPE_SWAPS).forEach(pipe => {
    event.replaceInput({ input: pipe }, pipe, ORITECH_PIPE_SWAPS[pipe]);
  });
});
