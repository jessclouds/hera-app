insert into public.communities (slug, name, description, is_soft_room) values
  ('ppd-support', 'PPD support', 'Gentle support for postpartum depression, anxiety, identity changes, and emotional heaviness.', true),
  ('sleep-deprivation', 'Sleep deprivation', 'Practical and emotional support for nights that come in tiny pieces.', false),
  ('marriage-stress', 'Marriage stress', 'Tender conversations about partnership shifts after baby.', false)
on conflict (slug) do nothing;

insert into public.topic_suggestions (name, why_it_matters, status) values
  ('Overstimulated mothers', 'Many mothers need language and support for sensory overload.', 'voting'),
  ('Returning to work after baby', 'A soft place for guilt, logistics, and identity transitions.', 'voting'),
  ('Quiet evening circle', 'Nighttime loneliness can feel especially sharp.', 'review');

insert into public.helplines (country_code, title, description, phone, url, is_emergency) values
  ('DEMO', 'Local emergency services', 'Placeholder. Replace with verified country emergency number.', null, null, true),
  ('DEMO', 'Crisis line placeholder', 'Placeholder. Replace with verified local crisis resource.', null, null, false),
  ('DEMO', 'Maternal mental health line', 'Placeholder. Replace with verified maternal mental health support.', null, null, false),
  ('DEMO', 'Domestic violence support', 'Placeholder. Replace with confidential family safety resources.', null, null, false);
