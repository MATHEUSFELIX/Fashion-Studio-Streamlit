import React from 'react';

interface IframeViewerProps {
  htmlContent: string;
  className?: string;
}

export function IframeViewer({ htmlContent, className = '' }: IframeViewerProps) {
  // Creating a blob URL to render the self-contained HTML safely
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);

  // Note: Only "allow-scripts" is used as requested.
  // "allow-same-origin" is explicitly excluded for security (preventing parent origin access).
  return (
    <div className={`border border-gray-200 rounded-lg overflow-hidden bg-surface ${className}`}>
      <iframe
        src={url}
        sandbox="allow-scripts"
        className="w-full h-full border-none"
        title="ARCA Generated Content"
      />
    </div>
  );
}
