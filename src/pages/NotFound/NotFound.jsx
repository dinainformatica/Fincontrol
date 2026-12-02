import { useNavigate } from "react-router";
import { FileSearch, ArrowLeft } from "lucide-react";

import Button from '../../components/Button/Button.jsx'
import './NotFound.css'

function NotFound() {
    const navigate = useNavigate();

    return (
        <section className="not-found">

            <div className="not-found-icon">
                <FileSearch size={36}/>
            </div>

            <span not-found-code>
                404
            </span>

            <h1>Página não encontrada</h1>

            <p>A página que você procura não existe ou foi removida.</p>

            <Button onClick={() => navigate('/')}>
                <ArrowLeft size={18} />
                Voltar ao Dashboard
            </Button>
        </section>
    )
}

export default NotFound