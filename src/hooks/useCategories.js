import { useState, useEffect } from "react";

import { useAuth } from "./useAuth";

import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from '../services/categoryService'

export function useCategories() {

    const { user } = useAuth();

    const userId = user?.id;

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadCategories() {
            setLoading(true);
            setError('')

            try {
                const data = userId
                    ? await getCategories(userId)
                    : [];

                if (active) {
                    setCategories(data)
                }
            } catch {
                if (active) {
                    setError('Não foi possível carregar as categorias.');
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadCategories();

        return () => {
            active = false
        }
    }, [userId, refreshKey])

    function sortCategories(items) {
        return [...items].sort((a, b) => 
            a.name.localeCompare(b.name, 'pt-BR')
        );
    }

    function reload() {
        setRefreshKey((previous) => previous + 1);
    }

    async function addCategory(category) {
        const data = await createCategory(category);

        setCategories((previous) => 
            sortCategories([...previous, data])    
        )

        return data;
    }

    async function editCategory(id, category) {
        const data = await updateCategory(id, category);

        setCategories((previous) => 
            sortCategories (
                previous.map((item) => 
                    item.id === id ? data : item
                )
            )
        );

        return data;
    }

    async function removeCategory(id) {
        await deleteCategory(id);

        setCategories((previous) => 
            previous.filter((item) => item.id !== id)    
        );
    }

    return {
        categories,
        loading,
        error,
        reload,
        addCategory,
        editCategory,
        removeCategory
    }
}