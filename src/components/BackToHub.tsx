import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface BackToHubProps {
  /**
   * When the surrounding section is dark (navy hero), pass `tone="dark"`
   * so the link reads white-on-dark. Default `tone="light"` for white pages.
   */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Standardized "back to hub" breadcrumb. Replaces three different ad-hoc
 * implementations across subpages so copy and visual weight stay consistent.
 */
const BackToHub = ({ tone = 'light', className = '' }: BackToHubProps) => {
  const base =
    'inline-flex items-center gap-1.5 text-body-xs font-semibold transition-colors';
  const colors =
    tone === 'dark'
      ? 'text-white/70 hover:text-white'
      : 'text-muted-foreground hover:text-foreground';

  return (
    <Link to="/" className={`${base} ${colors} ${className}`}>
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      Voltar para o Hub
    </Link>
  );
};

export default BackToHub;
