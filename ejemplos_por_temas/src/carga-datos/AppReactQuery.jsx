import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import CargaDatosReactQuery from "./CargaDatosReactQuery.jsx";

// useSuspenseQuery necesita que exista un QueryClient (aquí vive la caché)
// y que los componentes que lo usan estén envueltos en un
// <QueryClientProvider> que lo reparta por contexto.
const queryClient = new QueryClient();

export default function AppReactQuery() {
  return (
    <QueryClientProvider client={queryClient}>
      <CargaDatosReactQuery />
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}
