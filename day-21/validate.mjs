// Checks one triage answer against triage.schema.json, plus the rules a schema
// can't say well (confidence 0..1, no empty strings). Returns a list of errors.
import { readFileSync } from 'node:fs';

export const schema = JSON.parse(
  readFileSync(new URL('./triage.schema.json', import.meta.url), 'utf8'),
);

export function validate(answer) {
  if (answer === null || typeof answer !== 'object' || Array.isArray(answer)) {
    return ['the answer must be one JSON object'];
  }
  const errors = [];
  for (const key of schema.required) {
    if (!(key in answer)) errors.push(`missing field "${key}"`);
  }
  for (const [key, value] of Object.entries(answer)) {
    const rule = schema.properties[key];
    if (!rule) { errors.push(`unknown field "${key}"`); continue; }
    if (rule.type === 'string' && (typeof value !== 'string' || value.trim() === '')) {
      errors.push(`"${key}" must be a non-empty string`);
    }
    if (rule.type === 'number' && typeof value !== 'number') {
      errors.push(`"${key}" must be a number`);
    }
    if (rule.enum && !rule.enum.includes(value)) {
      errors.push(`"${key}" must be one of ${rule.enum.join(', ')}`);
    }
  }
  if (typeof answer.confidence === 'number' && (answer.confidence < 0 || answer.confidence > 1)) {
    errors.push('"confidence" must be between 0 and 1');
  }
  return errors;
}
