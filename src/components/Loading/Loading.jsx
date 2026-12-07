import { Wallet, LoaderCircle } from "lucide-react";

import './Loading.css';

function Loading({

    message = 'Carregando FinControl...'
}) {

    return (
        <div className="loading-screen" role="status">

            <div className="loading-logo">
                <Wallet size={32}/> 
            </div>

            <h2>FinControl</h2>

            <LoaderCircle
                size={28}
                className="loading-spinner"
            />

            <p>{message}</p>
        </div>
    )
}

export default Loading