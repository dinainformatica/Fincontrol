export function calcularResumo(transacoes, mes, ano) {
    const lancamentosDoMes = transacoes.filter((item) => {
        const data = new Date(`${item.date}T00:00:00`);

        return (
            data.getMonth() === mes &&
            data.getFullYear() === ano
        );
    });

    const receitas = lancamentosDoMes.filter(
        (item) => item.type === 'income'
    );

    const despesas = lancamentosDoMes.filter(
        (item) => item.type === 'expense'
    );

    const total = (lista) => 
        lista.reduce(
            (soma, item) => soma + Number(item.amount || 0),
            0
        );

    const recebido = total(
        receitas.filter((item) => item.status === 'received')
    );

    const pago = total(
        despesas.filter((item) => item.status === 'paid')
    );

    const totalReceitas = total(receitas);
    const totalDespesas = total(despesas);

    return {
        totalReceitas,
        totalDespesas,
        recebido,
        pago,
        aReceber:  totalReceitas - recebido,
        aPagar: totalDespesas - pago,
        saldoPrevisto: totalReceitas - totalDespesas,
        saldoRealizado: recebido - pago
    };
}