/**
 * The "we miss you" welcome shows once each time the app is opened (per
 * browser tab session), for families who left. Testing can reset it.
 */
const KEY = 'tickleright-miss-you-shown';

export function shouldWelcomeBack(): boolean {
  return sessionStorage.getItem(KEY) !== '1';
}

export function markWelcomedBack(): void {
  sessionStorage.setItem(KEY, '1');
}

export function resetWelcomeBack(): void {
  sessionStorage.removeItem(KEY);
}
