import { useHistory, useLocation } from 'react-router-dom';
import { useAppDispatch, } from '@/app/hooks';
import { recipesActions } from './recipesSlice';
import { useCallback, useEffect } from 'react';


// ?query=pizza&page=2...

export const useSearch = () => {
    const location = useLocation();
    const history = useHistory();
    const dispatch = useAppDispatch();


    const resetSearch = () => {
        history.push({ search: '' })
        dispatch(recipesActions.setUrlParams({ query: '', page: 1 }));
    }

    const setSearch = useCallback((params: { page?: number, query?: string }) => {
        //read currll
        const sp = new URLSearchParams(location.search);

        //merge
        const merged = { ...Object.fromEntries(sp.entries()), ...params };

        const newSp = new URLSearchParams();
        // get params

        if (merged.query) newSp.set('query', merged.query);
        if (merged.page && merged.page > 1) newSp.set('page', String(merged.page || 1));

        console.log(newSp.toString())

        history.push({ search: newSp.toString() })

        //push to store
        dispatch(recipesActions.setUrlParams(merged));

        //synch
    }, [location.search]);

    return { setSearch, resetSearch };
}

export const urlEffects = () => {
    const location = useLocation();
    const dispatch = useAppDispatch();

    useEffect(() => {
        const sp = new URLSearchParams(location.search);
        const query = sp.get('query') || '';
        const page = parseInt(sp.get('page') || '1', 10);

        dispatch(recipesActions.setUrlParams({ query, page }));

    }, [])


}