import { AppHeader } from '../components/AppHeader';
import { findPack } from '../content';
import { BriefingPage } from '../features/briefing/BriefingPage';
import { ExercisePage } from '../features/exercise/ExercisePage';
import { LibraryPage } from '../features/library/LibraryPage';
import { ReportPage } from '../features/report/ReportPage';
import { RubricPage } from '../features/rubric/RubricPage';
import { paths, useRoute } from './routes';
import { useStore } from './useStore';

export function App() {
  const route = useRoute();
  const api = useStore();

  const renderPage = () => {
    if (route.name === 'library') return <LibraryPage api={api} />;
    if (route.name === 'rubric') return <RubricPage />;

    const pack = findPack(route.packId);
    if (!pack) {
      return (
        <div className="empty">
          <h1>Scenario not found</h1>
          <a className="button button--primary" href={paths.library}>
            Back to scenarios
          </a>
        </div>
      );
    }

    const session = api.store.sessions[pack.id];
    if (route.name === 'briefing' || !session) {
      return <BriefingPage key={pack.id} pack={pack} api={api} />;
    }
    if (route.name === 'exercise') return <ExercisePage key={pack.id} pack={pack} api={api} />;
    return <ReportPage key={pack.id} pack={pack} session={session} api={api} />;
  };

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to content
      </a>
      <AppHeader facilitator={api.store.facilitator} onFacilitatorChange={api.setFacilitator} />
      {api.storageBlocked && (
        <p className="banner" role="alert">
          Your browser is blocking storage, so progress will be lost when you close this tab.
        </p>
      )}
      <main id="main" className="page" tabIndex={-1}>
        {renderPage()}
      </main>
      <footer className="site-footer">
        Tabletop practice only. This app runs no technical actions, and all people and organisations
        are fictional. Your answers stay in this browser.
      </footer>
    </>
  );
}

/** Move focus without changing the hash, which the router owns. */
function skipToMain(event: React.MouseEvent) {
  event.preventDefault();
  document.getElementById('main')?.focus();
}
