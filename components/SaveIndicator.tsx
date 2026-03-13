import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function SaveIndicator({
  status,
}: {
  status: 'idle' | 'saving' | 'saved' | 'error';
}) {
  if (status === 'saving') {
    return (
      <p className="flex items-center gap-1 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Saving...
      </p>
    );
  }
  if (status === 'saved') {
    return (
      <p className="flex items-center gap-1 text-sm text-green-600">
        <CheckCircle2 className="h-4 w-4" /> Saved
      </p>
    );
  }
  if (status === 'error') {
    return (
      <p className="flex items-center gap-1 text-sm text-red-500">
        <AlertCircle className="h-4 w-4" /> Error saving
      </p>
    );
  }
  return <p className="text-sm text-muted-foreground">Idle</p>;
}
