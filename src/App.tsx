import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, onSnapshot } from 'firebase/firestore';
import { AboutGovernanceSection } from './components/AboutGovernanceSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  MemberRegistrationSection,
  type MemberRegistrationRecord,
} from './components/MemberRegistrationSection';
import { Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { ProgramsSection } from './components/ProgramsSection';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from './firebase';

function EpsaPortal() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [registration, setRegistration] =
    useState<MemberRegistrationRecord | null>(null);
  const [adminRegistrations, setAdminRegistrations] = useState<
    MemberRegistrationRecord[]
  >([]);
  const [authError, setAuthError] = useState<string | null>(null);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    if (!auth) {
      setAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setRegistration(null);
        setAdminRegistrations([]);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!authReady || !user || !db) return;

    const regPath = `memberRegistrations/${user.uid}`;
    const unsubReg = onSnapshot(
      doc(db, 'memberRegistrations', user.uid),
      (snap) => {
        if (snap.exists()) {
          setRegistration(snap.data() as MemberRegistrationRecord);
        } else {
          setRegistration(null);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, regPath);
      }
    );

    let unsubAdmin: (() => void) | undefined;
    if (isAdmin) {
      unsubAdmin = onSnapshot(
        collection(db, 'memberRegistrations'),
        (snap) => {
          const all = snap.docs.map((d) => d.data() as MemberRegistrationRecord);
          setAdminRegistrations(all);
        },
        (error) => {
          handleFirestoreError(
            error,
            OperationType.LIST,
            'memberRegistrations'
          );
        }
      );
    }

    return () => {
      unsubReg();
      if (unsubAdmin) unsubAdmin();
    };
  }, [authReady, user, isAdmin]);

  async function handleSignIn() {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to complete sign-in.';
      setAuthError(msg);
    }
  }

  async function handleSignOut() {
    setAuthError(null);
    await signOutUser();
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      {authError && (
        <div
          role="alert"
          className="bg-red-50 border-b border-red-200 px-4 py-2.5 text-center text-xs font-medium text-red-800"
        >
          Sign-in notice: {authError}
        </div>
      )}
      <main className="flex-1">
        <HeroSection />
        <AboutGovernanceSection />
        <ProgramsSection />
        <NewsSection />
        <MemberRegistrationSection
          user={user}
          authReady={authReady}
          isAdmin={isAdmin}
          registration={registration}
          adminRegistrations={adminRegistrations}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <EpsaPortal />
    </ErrorBoundary>
  );
}
