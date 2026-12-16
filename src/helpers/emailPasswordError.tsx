const ERRORS = {
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/email-already-in-use': 'Unable to create account with that email.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/wrong-password': 'Incorrect password',
  'auth/operation-not-allowed': 'Sign ups are disabled',
  'auth/invalid-email': 'Invalid email address',
  'auth/user-not-found': 'No account found for this email',
}

export const getEmailPasswordErrorMessage = (e: unknown): string | undefined =>
  typeof (e as { code?: unknown })?.code === 'string'
    ? ERRORS[(e as { code: string }).code]
    : undefined
