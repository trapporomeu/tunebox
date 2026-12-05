import { Cloud, CircleNotch as Loader2 } from '@phosphor-icons/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import i18n from 'i18next';
import { useEffect, useState } from 'react';
import { apiClient } from '@/api/client';
import { Button } from '@/kit/button';
import { useToast } from '@/kit/use-toast';
import { SettingRow, SettingSection } from './setting-row';

// "Log in with browser" device pairing. The backend opens the system browser
// and completes the code exchange; here we just kick it off and poll status
// until the link goes live. The API key never touches the frontend.
export function CloudSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [polling, setPolling] = useState(false);

  const { data: status } = useQuery({
    queryKey: ['cloud-status'],
    queryFn: () => apiClient.getCloudStatus(),
    refetchInterval: polling ? 2000 : false,
  });

  const connected = status?.connected ?? false;

  // Once the browser flow completes, stop polling and celebrate.
  useEffect(() => {
    if (connected && polling) {
      setPolling(false);
      toast({
        title: i18n.t('toast.cloudConnected'),
        description: i18n.t('toast.cloudLinkedAs', {
          name: status?.device_name ?? i18n.t('toast.thisDevice'),
        }),
      });
    }
  }, [connected, polling, status?.device_name, toast]);

  // Give up after two minutes so an abandoned browser flow doesn't leave the
  // button stuck on "Waiting for browser…". The backend state stays valid for
  // ten, so the user can simply start again.
  useEffect(() => {
    if (!polling) return;
    const timeoutId = window.setTimeout(() => {
      setPolling(false);
      toast({
        title: i18n.t('toast.signInTimedOut'),
        description: i18n.t('toast.signInTimedOutDesc'),
        variant: 'destructive',
      });
    }, 120_000);
    return () => window.clearTimeout(timeoutId);
  }, [polling, toast]);

  const startLogin = useMutation({
    mutationFn: () => apiClient.startCloudLogin(),
    onSuccess: () => {
      setPolling(true);
      toast({
        title: i18n.t('toast.continueInBrowser'),
        description: i18n.t('toast.continueInBrowserDesc'),
      });
    },
    onError: (error: Error) =>
      toast({
        title: i18n.t('toast.signInFailed'),
        description: error.message,
        variant: 'destructive',
      }),
  });

  const disconnect = useMutation({
    mutationFn: () => apiClient.disconnectCloud(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cloud-status'] });
      toast({
        title: i18n.t('toast.disconnected'),
        description: i18n.t('toast.disconnectedDesc'),
      });
    },
    onError: (error: Error) =>
      toast({
        title: i18n.t('toast.disconnectFailed'),
        description: error.message,
        variant: 'destructive',
      }),
  });

  const busy = startLogin.isPending || polling;

  return (
    <SettingSection
      title="Tunebox Cloud"
      description="End-to-end encrypted backup & sync across your devices."
    >
      <SettingRow
        title={connected ? 'Connected' : 'Account'}
        description={
          connected
            ? `Linked as ${status?.device_name ?? 'this device'}${
                status?.key_prefix ? ` · ${status.key_prefix}…` : ''
              }`
            : 'Log in to back up and sync your captures and generations.'
        }
        action={
          connected ? (
            <Button
              disabled={disconnect.isPending}
              onClick={() => disconnect.mutate()}
              size="sm"
              variant="outline"
            >
              {disconnect.isPending ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                  Disconnecting…
                </>
              ) : (
                'Disconnect'
              )}
            </Button>
          ) : (
            <Button disabled={busy} onClick={() => startLogin.mutate()} size="sm">
              {busy ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
                  {polling ? 'Waiting for browser…' : 'Opening…'}
                </>
              ) : (
                <>
                  <Cloud className="h-3.5 w-3.5 mr-1.5" />
                  Log in with browser
                </>
              )}
            </Button>
          )
        }
      />

      {connected && (
        <SettingRow
          title="Manage"
          description="Revoke this device, add API keys, or manage billing from your account."
        >
          <a
            className="text-sm text-primary hover:underline"
            href={status?.dashboard_url}
            rel="noopener noreferrer"
            target="_blank"
          >
            Open account dashboard ↗
          </a>
        </SettingRow>
      )}
    </SettingSection>
  );
}
