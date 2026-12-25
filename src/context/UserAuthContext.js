import { createContext, useContext, useEffect, useState } from "react";

import { useDispatch } from "react-redux";
import { setUserInfo, removeUserInfo } from "../store/auth";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut,
    onAuthStateChanged,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

import { auth } from "../config/Firebase";

const userAuthContext = createContext();

export function UserAuthContextProvider({ children }) {
    const dispatch = useDispatch();
    const [user, setUser] = useState({});

    function requireAuth() {
        if (!auth) throw new Error("Configure Firebase in .env.local to use authentication.");
    }

    function logIn(email, password) {
        requireAuth();
        return signInWithEmailAndPassword(auth, email, password);
    }

    async function signUp(name, email, password) {
        requireAuth();
        return createUserWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                await updateProfile(userCredential.user, {
                    displayName: name
                });
                return userCredential;
            });
    }

    function logOut() {
        requireAuth();
        return signOut(auth);
    }

    function googleSignIn() {
        requireAuth();
        const googleAuthProvider = new GoogleAuthProvider();
        return signInWithPopup(auth, googleAuthProvider);
    }

    useEffect(() => {
        if (!auth) {
            setUser(null);
            dispatch(removeUserInfo());
            return;
        }
        const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
            setUser(currentuser);

            if (currentuser) {
                dispatch(setUserInfo(currentuser.providerData[0]))
            } else {
                dispatch(removeUserInfo())
            }
        });

        return () => {
            unsubscribe();
        };
    }, [dispatch]);

    return (
        <userAuthContext.Provider value={{ user, logIn, signUp, logOut, googleSignIn }}>
            {children}
        </userAuthContext.Provider>
    )
}

export function useUserAuth() {
    return useContext(userAuthContext)
}
