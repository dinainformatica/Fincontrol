import { ShoppingCart } from "lucide-react";
import PagePlaceholder from "../../components/PagePlaceholder/PagePlaceholder";

function Compras() {
    return (
        <PagePlaceholder
            title="Lista de compras"
            description="Organize suas compras mensais de supermercado."
            icon={ShoppingCart}
        />
    )
}

export default Compras