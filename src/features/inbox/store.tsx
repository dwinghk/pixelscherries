import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createInboxStore } from "./mock";
import type { InboxActions, InboxState, InboxStore } from "./types";

const InboxStoreContext = createContext<InboxStore | null>(null);

export function InboxStoreProvider({
  children,
  store,
}: {
  children: ReactNode;
  store?: InboxStore;
}) {
  const [storeInstance] = useState<InboxStore>(() => store ?? createInboxStore());

  useEffect(() => {
    if (store) return;
    return () => {
      storeInstance.dispose();
    };
  }, [store, storeInstance]);

  return <InboxStoreContext.Provider value={storeInstance}>{children}</InboxStoreContext.Provider>;
}

export function useInboxStore(): InboxStore {
  const store = useContext(InboxStoreContext);
  if (!store) throw new Error("useInboxStore must be used within InboxStoreProvider");
  return store;
}

export function useInboxState(): InboxState {
  const store = useInboxStore();
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}

export function useInboxActions(): InboxActions {
  return useInboxStore().actions;
}
