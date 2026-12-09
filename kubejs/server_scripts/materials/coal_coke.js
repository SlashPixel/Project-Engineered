// priority: -100
ServerEvents.tags('item', event => {
  COKE_FORMS.forEach(form => form.duplicates.forEach(item => event.add(form.tag, item)));
});

ServerEvents.recipes(event => {
  COKE_FORMS.forEach(form =>
    form.duplicates.forEach(item => {
      event.replaceInput({ input: item }, item, form.target);
      event.replaceOutput({ output: item }, item, form.target);
    })
  );
});
