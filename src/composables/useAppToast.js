import { useToast } from 'primevue/usetoast';

export function useAppToast() {
  const toast = useToast();

  const success = (detail, summary = 'Успех') =>
    toast.add({ severity: 'success', summary, detail, life: 3000 });

  const error = (detail, summary = 'Ошибка') =>
    toast.add({ severity: 'error', summary, detail, life: 5000 });

  const warn = (detail, summary = 'Внимание') =>
    toast.add({ severity: 'warn', summary, detail, life: 5000 });

  const info = (detail, summary = 'Информация') =>
    toast.add({ severity: 'info', summary, detail, life: 5000 });

  return { success, error, warn, info };
}
