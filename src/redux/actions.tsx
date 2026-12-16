import { authRef, provider } from '../config/firebase'
import { Dispatch } from 'redux'
import firebase from 'firebase/app'
import SignIn from '../components/SignIn'

export const FETCH_USER = 'FETCH_USER'

export interface UserAction {
  type: typeof FETCH_USER
  payload: firebase.User | null
}

export const fetchUser = (dispatch: Dispatch<UserAction>) => {
  console.log('fetchUser')
  authRef.onAuthStateChanged(user => {
    console.log('onAuthStateChanged hook', { user })
    if (user) {
      dispatch({
        type: FETCH_USER,
        payload: user,
      })
    } else {
      dispatch({
        type: FETCH_USER,
        payload: null,
      })
    }
  })

  authRef
    .getRedirectResult()
    .then(result => {
      // The signed-in user info.
      const user = result.user
      console.log('received user redirect result:', { user })
      if (user) {
        dispatch({
          type: FETCH_USER,
          payload: user,
        })
      }
    })
    .catch(error => {
      // Handle Errors here.
      const errorCode = error.code
      const errorMessage = error.message
      // The email of the user's account used.
      const email = error.customData.email
      // The AuthCredential type that was used.
      console.log('Auth error', { errorCode, errorMessage, email })
    })
}
export type FetchUser = typeof fetchUser

export const signIn = (dispatch: Dispatch<UserAction>) => {
  authRef
    .signInWithRedirect(provider)
    .then(() => {
      // no-op
      authRef
        .getRedirectResult()
        .then(result => {
          // The signed-in user info.
          const user = result.user
          console.log('received user redirect result in signIn ref:', { user })
          if (user) {
            dispatch({
              type: FETCH_USER,
              payload: user,
            })
          }
        })
        .catch(error => {
          // Handle Errors here.
          const errorCode = error.code
          const errorMessage = error.message
          // The email of the user's account used.
          const email = error.customData.email
          // The AuthCredential type that was used.
          console.log('Auth error', { errorCode, errorMessage, email })
        })
    })
    .catch(error => {
      console.log(error)
    })
}

export type SignIn = typeof SignIn

export const signOut = () => {
  authRef
    .signOut()
    .then(() => {
      // Sign-out successful.
    })
    .catch(error => {
      console.log(error)
    })
}

export type SignOut = typeof signOut
