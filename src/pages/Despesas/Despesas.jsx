import { TrendingDown } from "lucide-react";
import PagePlaceholder from "../../components/PagePlaceholder/PagePlaceholder";

function Despesas() {
    return (
        <PagePlaceholder
            title="Despesas"
            description="Controle suas contas e pagamentos mensais"
            icon={TrendingDown}
        />
    )
}

export default Despesas;