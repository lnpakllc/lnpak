// Lead types ("services" on inquiry forms and in the CRM) come from the database so staff can add and rename them.
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { get } from './api';
import { SERVICES, registerLeadTypes } from './constants';

const BUILT_IN = SERVICES.map((s) => ({ ...s, active: true }));

// admin: also returns hidden types (staff still need them to read old leads).
export function useLeadTypes({ admin = false } = {}) {
  const { data, isPending: pending, isError } = useQuery({
    queryKey: ['lead-types', admin ? 'admin' : 'public'],
    queryFn: async () => {
      const rows = (await get(admin ? '/admin/lead-types' : '/content/leadTypes', { limit: 100 })).data;
      const list = rows.map((r) => ({ value: r.value, label: r.title, active: r.isPublished !== false }));
      if (admin) registerLeadTypes(list);
      return list;
    },
    staleTime: 60 * 1000,
    retryOnMount: false, // a failed load must never flip the admin pages back to a spinner; the built-in names are used instead
  });
  return useMemo(() => {
    const all = data?.length ? data : BUILT_IN;
    const isPending = pending && !isError; // never block the admin pages on a failed request
    return { all, active: all.filter((t) => t.active), isPending };
  }, [data, pending, isError]);
}

// The active types plus the one a record already has, even if that type is now hidden.
export const optionsFor = (types, current) => (current && !types.active.some((t) => t.value === current) ? [...types.active, ...types.all.filter((t) => t.value === current)] : types.active);
