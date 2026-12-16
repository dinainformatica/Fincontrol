import { useContext } from "react";

import {
    PeriodContext
} from '../contexts/PeriodContext'

export function usePeriod() {

    const context = useContext(PeriodContext);

    if(!context) {
        throw new Error(
            'usePeriod deve ser utilizado dentro do PeriodProvider.'
        );
    }

    return context;
}