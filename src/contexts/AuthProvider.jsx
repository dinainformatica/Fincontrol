import { useEffect, useState } from "react";

import { AuthContext } from './AuthContext'
import { supabase } from '../services/supabase'


function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    const user = session?.user ?? null;

    useEffect(() => {

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, currentSession) => {
                setSession(currentSession);
                setLoading(false)
            }
        );

        return() => {
            subscription.unsubscribe();
        };
    }, []);

    async function signIn(email, password) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password
        });

        if(error) {
            throw error;
        }

        return data;
    }

    async function signUp(name, email, password) {
        const { data, error } = await supabase.auth.signUp({
            email: email.trim(),
            password,

            options: {
                data: {
                    full_name: name.trim()
                },

                emailRedirectTo: `${window.location.origin}/`
            }
        });

        if(error) {
            throw error
        }

        return data;
    }

    async function signOut() {
        const { error } = await supabase.auth.signOut({
            scope: 'local'
        });

        if(error) {
            throw error
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                session,
                loading,
                signIn,
                signUp,
                signOut
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;