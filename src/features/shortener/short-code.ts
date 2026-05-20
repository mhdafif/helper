const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function createShortCode(random = Math.random, length = 7) {
  let code = ''

  for (let index = 0; index < length; index += 1) {
    const characterIndex = Math.floor(random() * ALPHABET.length)
    code += ALPHABET[characterIndex] ?? ALPHABET[0]
  }

  return code
}
