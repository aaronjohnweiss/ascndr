import { Field, ValidationError } from '../components/EntityModal'

export type SignUpCreds = Creds & {
  confirmPassword: string
}

export type Creds = {
  email: string
  password: string
}

export const signUpFields: Field<SignUpCreds>[] = [
  {
    title: 'Email',
    name: 'email',
  },
  {
    title: 'Password',
    name: 'password',
    options: { type: 'password' },
  },
  {
    title: 'Confirm Password',
    name: 'confirmPassword',
    options: { type: 'password' },
  },
]

export const signInFields: Field<Creds>[] = [
  {
    title: 'Email',
    name: 'email',
  },
  {
    title: 'Password',
    name: 'password',
    options: { type: 'password' },
  },
]

export const validateSigninFields = (creds: Creds): ValidationError[] => [
  {
    field: 'email',
    message: 'Email cannot be blank',
    isValid: !!creds.email,
  },
  {
    field: 'password',
    message: 'Password cannot be blank',
    isValid: !!creds.password,
  },
]

export const validateSignupFields = (creds: SignUpCreds): ValidationError[] => [
  ...validateSigninFields(creds),
  {
    field: 'confirmPassword',
    message: 'Password does not match',
    isValid: creds.password === creds.confirmPassword,
  },
]
