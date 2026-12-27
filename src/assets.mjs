export function asset(key) {
  if (!/^[a-zA-Z0-9_./-]+$/.test(key) || key.startsWith('/') || key.includes('..')) throw Error('Invalid asset path')
  return './assets/' + key
}
