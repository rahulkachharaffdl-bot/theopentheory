import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

export function NotFoundPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center bg-[#F7F3EE] px-6 py-24">
      <div className="max-w-md text-center space-y-6">
        <div className="w-16 h-16 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center mx-auto shadow-md">
          <Compass className="w-8 h-8" />
        </div>
        <div className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold">
          Error 404 · Page Not Found
        </div>
        <h1 className="text-3xl sm:text-4xl font-display text-[#172A45]">
          A Space Yet Uncharted
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          The page you are looking for has moved or does not exist within The Open Theory directory. Let us guide you back to our common floors.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#B28B61]" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
