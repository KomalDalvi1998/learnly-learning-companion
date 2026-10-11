-- Migration-ready reference schema only. The current application remains in-memory.
create table learning_age_bands (
  id text primary key, label text not null, min_age_months integer not null check (min_age_months >= 12),
  max_age_months integer, check (max_age_months is null or max_age_months > min_age_months)
);
create table learning_resource_templates (id text primary key, page_format text not null default 'A4');
create table learning_resources (
  id text primary key, title text not null, description text not null,
  resource_type text not null, age_band_id text not null references learning_age_bands(id),
  subject text not null, skill text not null, difficulty text not null, language text not null,
  parent_guidance text, tags text[] not null default '{}',
  template_id text not null references learning_resource_templates(id),
  downloadable_formats text[] not null default '{pdf,docx}'
);
create table learning_resource_pages (
  resource_id text references learning_resources(id) on delete cascade,
  page_number integer not null check (page_number > 0),
  instructions_for_learner text not null, structured_activity_content jsonb not null,
  illustration_references text[], answer_key jsonb,
  primary key (resource_id, page_number)
);
-- Add family ownership and authenticated access policies before deploying this schema.
