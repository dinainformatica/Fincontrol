import { Tags } from 'lucide-react';
import PagePlaceholder from '../../components/PagePlaceholder/PagePlaceholder';

function Categorias() {
  return (
    <PagePlaceholder
      title="Categorias"
      description="Organize suas receitas e despesas por categoria."
      icon={Tags}
    />
  );
}

export default Categorias;