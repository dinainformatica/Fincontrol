import { ChartNoAxesCombined } from 'lucide-react';
import PagePlaceholder from '../../components/PagePlaceholder/PagePlaceholder';

function Relatorios() {
  return (
    <PagePlaceholder
      title="Relatórios"
      description="Analise sua evolução financeira ao longo dos meses."
      icon={ChartNoAxesCombined}
    />
  );
}

export default Relatorios;