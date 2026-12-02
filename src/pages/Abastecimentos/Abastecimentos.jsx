import { Fuel } from "lucide-react";
import PagePlaceholder from "../../components/PagePlaceholder/PagePlaceholder";

function Abastecimento() {
    return(
        <PagePlaceholder
            title="Abastecimentos"
            description="Acompanhe seus gastos com combustível."
            icon={Fuel}
        />
    );
}

export default Abastecimento;