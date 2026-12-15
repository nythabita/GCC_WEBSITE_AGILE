import { formConfigs, legacyFormConfigs, type FormVersion, type ProgramSlug } from '../../shared/forms.ts';
import type { Answers, Field } from '../../shared/form-types.ts';

// Turns stored answers back into readable label/value rows, following the same form configuration the user filled in.
export type AnswerRow = { label: string; value: string };

const text = (value: Answers[string] | undefined) => (typeof value === 'string' ? value.trim() : '');
const list = (value: Answers[string] | undefined) => (Array.isArray(value) ? value : []);

function rowsFor(field: Field, answers: Answers): AnswerRow[] {
  switch (field.type) {
    case 'note': return [];
    case 'group': return field.fields.flatMap((sub) => rowsFor(sub, answers));
    case 'radio': {
      const value = text(answers[field.id]);
      return value ? [{ label: field.label, value: field.options.find((option) => option.value === value)?.label ?? value }] : [];
    }
    case 'checkboxes': {
      const value = list(answers[field.id]);
      return value.length ? [{ label: field.label, value: value.join(', ') }] : [];
    }
    case 'consent': return answers[field.id] === 'yes' ? [{ label: field.label, value: 'Disetujui' }] : [];
    case 'matrix':
      return field.rows.flatMap((row, index) => {
        const value = text(answers[`${field.id}.${index}`]);
        return value ? [{ label: row, value }] : [];
      });
    case 'perSelection':
      return [0, 1].flatMap((index) => {
        const value = text(answers[`${field.id}.${index}`]);
        const topic = list(answers[field.from])[index];
        return value ? [{ label: topic ? `${field.labels[index]} (${topic})` : field.labels[index], value }] : [];
      });
    case 'text': {
      const variant = field.dynamic?.map[text(answers[field.dynamic.by])];
      const label = variant?.label ?? field.label;
      const value = text(answers[field.id]);
      if (value) return [{ label, value }];
      return answers[`${field.id}.alt`] === 'yes' && field.alternative ? [{ label, value: field.alternative }] : [];
    }
    case 'textarea': {
      const value = text(answers[field.id]);
      return value ? [{ label: field.label, value }] : [];
    }
  }
}

export function describeFields(fields: Field[], answers: Answers): AnswerRow[] {
  return fields.flatMap(field => rowsFor(field, answers));
}

export function describeAnswers(slug: ProgramSlug, answers: Answers, version: FormVersion): AnswerRow[] {
  const config = (version === 1 ? legacyFormConfigs : formConfigs)[slug];
  return describeFields([...config.steps.flatMap(step => step.fields), ...(config.review.fields ?? [])], answers);
}
