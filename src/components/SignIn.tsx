import React, { Fragment } from 'react'
import { signIn, signInWithEmailAndPassword, signUpWithEmailAndPassword } from '../redux/actions'
import { FaGoogle, FaUnlock } from 'react-icons/fa'
import { Button, Col, Row } from 'react-bootstrap'
import { useHistory } from 'react-router'
import { useAppDispatch, useAppSelector } from '../redux'
import { useModalState } from '../helpers/useModalState'
import EntityModal from './EntityModal'
import {
  Creds,
  signInFields,
  signUpFields,
  validateSigninFields,
  validateSignupFields,
} from '../templates/signInFields'
import { getEmailPasswordErrorMessage } from '../helpers/emailPasswordError'
import { FaClipboardUser } from 'react-icons/fa6'

const ERRORS = {
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/email-already-in-use': 'Unable to create account with that email.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/wrong-password': 'Incorrect password',
}

const SignIn = () => {
  const history = useHistory()
  const dispatch = useAppDispatch()
  const auth = useAppSelector(state => state.auth)

  const [showSignupModal, openSignupModal, closeSignupModal] = useModalState()
  const [showSigninModal, openSigninModal, closeSigninModal] = useModalState()

  if (auth) {
    history.push('/')
  }

  const handleSignup = async (creds: Creds) => {
    try {
      await signUpWithEmailAndPassword(dispatch, creds.email, creds.password)
    } catch (e) {
      const message = getEmailPasswordErrorMessage(e) ?? 'Unknown error'
      return [
        {
          isValid: false,
          message: message,
          field: 'password',
        },
      ]
    }
  }
  const handleSignin = async (creds: Creds) => {
    try {
      await signInWithEmailAndPassword(dispatch, creds.email, creds.password)
    } catch (e) {
      const message = getEmailPasswordErrorMessage(e) ?? 'Unknown error'
      return [
        {
          isValid: false,
          message: message,
          field: 'password',
        },
      ]
    }
  }

  const renderSignupModal = () => (
    <EntityModal
      show={showSignupModal}
      handleClose={closeSignupModal}
      handleSubmitAsync={handleSignup}
      fields={signUpFields}
      validateState={validateSignupFields}
      title="Sign Up"
    />
  )

  const renderSigninModal = () => (
    <EntityModal
      show={showSigninModal}
      handleClose={closeSigninModal}
      handleSubmitAsync={handleSignin}
      fields={signInFields}
      validateState={validateSigninFields}
      title="Sign In"
    />
  )

  return (
    <Fragment>
      <h2>Sign in</h2>
      <h6 className="text-muted">Welcome.</h6>
      <Row>
        <Col xs={12} className="d-grid d-block">
          <Button href="#" className="social-signin" onClick={signIn}>
            <FaGoogle style={{ marginTop: '-2px' }} /> Sign in with Google
          </Button>
        </Col>
      </Row>
      <p>Don't have a Google account?</p>
      <Row>
        <Col xs={6} className="d-grid d-block">
          <Button variant="primary" onClick={openSigninModal}>
            <FaUnlock style={{ marginTop: '-2px' }} /> Sign In
          </Button>
        </Col>
        <Col xs={6} className="d-grid d-block">
          <Button variant="primary" onClick={openSignupModal}>
            <FaClipboardUser style={{ marginTop: '-2px' }} /> Sign Up
          </Button>
        </Col>
      </Row>
      {showSigninModal && renderSigninModal()}
      {showSignupModal && renderSignupModal()}
    </Fragment>
  )
}

export default SignIn
