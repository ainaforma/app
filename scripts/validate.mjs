// A small JSON Schema validator, enough for content/schema/*.json (no dependency):
// type, const, enum, required, properties, additionalProperties (false or a schema), items, minItems, maxItems,
// minLength, minimum, pattern, anyOf, and $ref to "#/$defs/<name>".
export function validate(schema, value, root = schema, path = '') {
  const errs = [];
  const at = path || '(top)';
  if (schema.$ref) {
    const name = schema.$ref.replace('#/$defs/', '');
    return validate(root.$defs[name], value, root, path);
  }
  if (schema.anyOf) {
    if (!schema.anyOf.some((s) => validate(s, value, root, path).length === 0)) errs.push(`${at}: not an allowed value (${JSON.stringify(value)})`);
    return errs;
  }
  const type = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
  if (schema.type) {
    const types = [].concat(schema.type);
    const ok = types.some((t) => t === type || (t === 'integer' && Number.isInteger(value)));
    if (!ok) return [`${at}: should be ${types.join(' or ')}, is ${type}`];
  }
  if ('const' in schema && value !== schema.const) errs.push(`${at}: should be ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) errs.push(`${at}: should be one of ${schema.enum.join(', ')} (is ${JSON.stringify(value)})`);
  if (type === 'string') {
    if (schema.minLength && value.length < schema.minLength) errs.push(`${at}: must not be empty`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errs.push(`${at}: "${value}" does not match ${schema.pattern}`);
  }
  if (type === 'number' && 'minimum' in schema && value < schema.minimum) errs.push(`${at}: should be at least ${schema.minimum}`);
  if (type === 'array') {
    if (schema.minItems != null && value.length < schema.minItems) errs.push(`${at}: needs at least ${schema.minItems} item(s)`);
    if (schema.maxItems != null && value.length > schema.maxItems) errs.push(`${at}: at most ${schema.maxItems} item(s)`);
    if (schema.items) value.forEach((v, i) => errs.push(...validate(schema.items, v, root, `${path}[${i}]`)));
  }
  if (type === 'object') {
    for (const k of schema.required || []) if (!(k in value)) errs.push(`${at}: missing "${k}"`);
    const props = schema.properties || {};
    for (const [k, v] of Object.entries(value)) {
      if (props[k]) errs.push(...validate(props[k], v, root, path ? `${path}.${k}` : k));
      else if (schema.additionalProperties === false) errs.push(`${at}: unknown field "${k}"`);
      else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') errs.push(...validate(schema.additionalProperties, v, root, path ? `${path}.${k}` : k));
    }
  }
  return errs;
}
