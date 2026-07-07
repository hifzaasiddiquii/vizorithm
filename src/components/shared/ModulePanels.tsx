
import ComplexityPanel, { type ComplexityEntry } from './ComplexityPanel';
import EducationalPanel from './EducationalPanel';
import OperationHistoryPanel from './OperationHistoryPanel';

interface ModulePanelsProps {
  history: string[];
  complexity: ComplexityEntry[];
  complexityTitle?: string;
  educational: React.ReactNode;
  educationalTitle?: string;
  historyEmptyMessage?: string;
}

export default function ModulePanels({
  history,
  complexity,
  complexityTitle,
  educational,
  educationalTitle,
  historyEmptyMessage,
}: ModulePanelsProps) {
  return (
    <div className="grid lg:grid-cols-3 gap-6 mt-8">
      <OperationHistoryPanel history={history} emptyMessage={historyEmptyMessage} />
      <ComplexityPanel title={complexityTitle} entries={complexity} />
      <EducationalPanel title={educationalTitle}>{educational}</EducationalPanel>
    </div>
  );
}
