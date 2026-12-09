import { Link } from 'react-router';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { CenteredMessage, linkButtonClass } from './CenteredMessage';

export function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <CenteredMessage title="Page not found" icon={<span className="text-lg font-bold" aria-hidden="true">404</span>}>
      <p>Sorry, we couldn’t find the page you were looking for.</p>
      <p className="pt-4">
        <Link to={{ pathname: '/', hash: '#report' }} className={linkButtonClass}>
          Go to the report form
        </Link>
      </p>
    </CenteredMessage>
  );
}
