import { supabase } from './supabase'

// READ - Consultar categorias
export async function getCategories(userId) {
    
    const { data, error } = await supabase 
        .from('categories')
        .select('*')
        .eq('user_id', userId)
        .order('name', { ascending: true });

        if(error) {
            throw error;
        }

        return data;
}

// CREATE Cadastrar categoria
export async function createCategory(category) {
    const { data, error } = await supabase
        .from('categories')
        .insert(category)
        .select()
        .single();

    if(error) {
        throw error;
    }

    return data;
}

// UPDATE Atualizar categoria
export async function updateCategory(id, category) {
    const { data, error } = await supabase
        .from('categories')
        .update(category)
        .eq('id', id)
        .select()
        .single();

    if(error) {
        throw error;
    }

    return data;
}

// DELETE - Excluir categoria
export async function deleteCategory(id) {
    const { data, error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)
        .select('id')
        .single();

    if(error) {
        throw error;
    }

    return data;

}