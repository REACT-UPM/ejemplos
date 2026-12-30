import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Deja sin comentar solo el ejemplo que quieras ver y guarda el fichero

// Componentes y JSX (módulos 04 y 05)
import App from './componentes/SaludoSimple.jsx'
// import App from './componentes/Saludo.jsx'
// import App from './componentes/SaludoConEstilo.jsx'
// import App from './componentes/SaludoCondicional.jsx'
// import App from './componentes/SaludoCondicional2.jsx'
// import App from './componentes/MailBox.jsx'

// Props y composición (06)
// import App from './props/props_state3/User.jsx'
// import App from './props/props_state4/ChildrenDemo.jsx'
// import App from './props/sincomposicion/App.jsx'
// import App from './props/sincomposicion/App5Comentarios.jsx'
// import App from './props/composicion/App.jsx'
// import App from './props/composicion/App5Comentarios.jsx'

// TypeScript (07)
// import App from './typescript/App.jsx'

// Estado (08)
// import App from './estado/Contador.jsx'
// import App from './estado/Contador2.jsx'
// import App from './estado/Contador3.jsx'
// import App from './estado/BotonCondicional.jsx'
// import App from './estado/Car.jsx'
// import App from './estado/Car2.jsx'
// import App from './estado/Car3.jsx'
// import App from './estado/props_state/User.jsx'
// import App from './estado/props_state2/User.jsx'
// import App from './estado/useState_enComponenteSuperior/muysimple/AppRoto.jsx'
// import App from './estado/useState_enComponenteSuperior/muysimple/App.jsx'
// import App from './estado/useState_enComponenteSuperior/mal/ListaCompra.jsx'
// import App from './estado/useState_enComponenteSuperior/bien/ListaCompra.jsx'
// import App from './estado/reglas_hooks/HookTrasReturnRoto.jsx'
// import App from './estado/reglas_hooks/HookTrasReturnArreglado.jsx'
// import App from './estado/reglas_hooks/HookEnFuncionAnidadaRoto.jsx'
// import App from './estado/reglas_hooks/HookEnFuncionAnidadaArreglado.jsx'
// import App from './estado/no_usamos_getElementById/Contador.jsx'
// import App from './estado/no_usamos_getElementById/Registro.jsx'

// Componentes de clase (08 y 12)
// import App from './clases/SaludoSimpleClase.jsx'
// import App from './clases/App.jsx'

// Listas y keys (09)
// import App from './listas/ListaProductos.jsx'

// Formularios (10)
// import App from './formularios/FormulariosAction.jsx'
// import App from './formularios/FormulariosUseActionState.jsx'
// import App from './formularios/FormulariosUseFormStatus.jsx'
// import App from './formularios/FormulariosComponentesControlados1.jsx'
// import App from './formularios/FormulariosComponentesControlados2.jsx'
// import App from './formularios/FormulariosComponentesControlados3.jsx'
// import App from './formularios/FormulariosComponentesControlados4.jsx'

// useRef (12)
// import App from './useref/UseRefUseStateVar.jsx'
// import App from './useref/UseRefInputFocus.jsx'
// import App from './useref/UseRefAsProp.jsx'
// import App from './useref/UseRefMeasureDiv.jsx'
// import App from './useref/UseRefToStoreTimeoutId.jsx'
// import App from './useref/UseRefCallbackConLimpieza.jsx'
// import App from './useref/UseRefBadExample.jsx'

// useEffect (12)
// import App from './useeffect/Contador4.jsx'
// import App from './useeffect/Contador5.jsx'

// Custom hooks y librerías de hooks (14)
// import App from './custom-hooks/basicos/ToggleExample.jsx'
// import App from './custom-hooks/basicos/FetchExample.jsx'
// import App from './custom-hooks/App.jsx'
// import App from './librerias-hooks/App.jsx'

// Rutas (15 y 18)
// import App from './rutas/rutas-protegidas/App.jsx'
// import App from './rutas/rutas-lazy/App.jsx'

// Suspense (16)
// import App from './errores-y-suspense/suspense/App.jsx'

// Carga de datos (17)
// import App from './carga-datos/CargaDatos.jsx'
// import App from './carga-datos/CargaDatosMejorado.jsx'
// import App from './carga-datos/CargaDatosUseSinCache.jsx'
// import App from './carga-datos/CargaDatosUseConCache.jsx'
// import App from './carga-datos/AppReactQuery.jsx'

// Optimización (18)
// import App from './optimizacion/optimizacion-renders/App.jsx'
// import App from './optimizacion/UseMemo/ExampleNoUseMemo.jsx'
// import App from './optimizacion/UseMemo/ExampleUseMemo.jsx'
// import App from './optimizacion/paginacion/App.jsx'

// Seguridad (19)
// import App from './seguridad/xss/App.jsx'
// import App from './seguridad/cors/App.jsx'
// import App from './seguridad/BotonAutorizacion.jsx'

// Preguntas de examen
// import App from './preguntas-de-examen/Examen.jsx'
// import App from './preguntas-de-examen/Examen2.jsx'

// Para ver los ejemplos con StrictMode: <StrictMode><App /></StrictMode>
createRoot(document.getElementById('root')).render(
    <App />
)
