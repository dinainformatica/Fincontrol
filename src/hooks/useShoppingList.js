import {
    useState,
    useEffect,
    useCallback,
    useRef
} from 'react';

import { supabase } from '../services/supabase';

import {
    getShoppingListsWithSummary,
    createShoppingList,
    updateShoppingList,
    deleteShoppingList,
    updateShoppingListStatus
} from '../services/shoppingService';

export  function useShoppingLists() {

    /* Estados */
    const [lists, setLists] = useState([]);

    const [loading, setLoading] = useState(true);

    const [refreshing, setRefreshing] = useState(false);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState(null);

    const [actionError, setActionError] = useState(null);


    /* Controle das requisições */
    const requestId = useRef(0);

    const mounted = useRef(false);

    const actionRunning = useRef(false);

    /* Usuário autenticado */
    const getAuthenticatedUser = useCallback(async () => {

        const {
            data: { user },
            error: authError
        } = await supabase.auth.getUser();

        if (authError) {
            throw authError;
        }

        if (!user) {
            throw new Error(
                'Usuário não autenticado.'
            );
        }

        return user;
    }, []);


    /* Carregamento das listas */
    const loadLists = useCallback(async ({
        silent = false
    } = {}) => {

        const currentRequest = ++requestId.current;

        if (!mounted.current)
            return false;

        if (silent) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        setError(null);

        try {

            const user = await getAuthenticatedUser();

            const result = await getShoppingListsWithSummary(
                user.id
            );

            if (
                !mounted.current ||
                currentRequest !== requestId.current
            ) {

                return false;
            }

            setLists(result);

            return true;
        } catch (err) {

            if (
                !mounted.current ||
                currentRequest !== requestId.current
            ) {
                return false;
            }

            setError(
                err?.message ||
                'Não foi possível carregar as listas.'
            );

            return false;
        } finally {

            if (
                mounted.current &&
                currentRequest === requestId.current
            ) {

                setLoading(false);
                setRefreshing(false);
            }
        }

    }, [getAuthenticatedUser]);

    /* Carregamento inicial */
    useEffect(() => {

        mounted.current = true;

        loadLists();

        return () => {

            mounted.current = false;

            requestId.current++;
        };

    }, [loadLists]);

    /* Atualização manual */
    const reload = useCallback(() => {

        return loadLists({
            silent: true
        });
    }, [loadLists]);

    /* Limpar erro de operação */
    const clearActionError = useCallback(() => {

        setActionError(null);
    }, []);

    /* Executa operações de cadastro e edição */
    const executeAction = useCallback(async (
        action
    ) => {

        if(actionRunning.current) {

            throw new Error(
                'Aguarde a operação atual terminar.'
            );
        }

        actionRunning.current = true;

        setSaving(true);
        setActionError(null);

        try {

            const result = await action();

            if(mounted.current) {

                await loadLists({
                    silent: true
                });
            }

            return result;
        } catch (err) {

            if (mounted.current) {

                setActionError(
                    err?.message ||
                    'Não foi possível concluir a operação.'
                );
            }

            throw err;
        } finally {

            actionRunning.current = false;

            if (mounted.current) {
                setSaving(false);
            }
        }
    }, [loadLists]);

    /* Criar lista */
    const createList = useCallback(async (
        values
    ) => {

        return executeAction(async () => {

            const user = await getAuthenticatedUser();

            return createShoppingList(
                user.id,
                values
            );
        });
    }, [
        executeAction,
        getAuthenticatedUser
    ]);

    /* Editar lista */
    const updateList = useCallback(async (
        listId,
        values
    ) => {

        return executeAction(() => 
            updateShoppingList(
                listId,
                values
            )
        );
    }, [executeAction]);

    /* Excluir lista */
    const removeList = useCallback(async (
        listId
    ) => {

        return executeAction(() => 
            deleteShoppingList(listId)
        );
    }, [executeAction]);


     /* Alterar status */
     const changeListStatus = useCallback(async (
        listId,
        status
     ) => {

        return executeAction(() => 
            updateShoppingListStatus(
                listId,
                status
            )
        );
     }, [executeAction]);

     /* Estado vazio */
     const isEmpty =
        !loading &&
        !error &&
        lists.length === 0;

        return {
            lists,
            loading,
            refreshing,
            saving,
            error,
            actionError,
            isEmpty,
            reload,
            createList,
            updateList,
            removeList,
            changeListStatus,
            clearActionError
        };

}