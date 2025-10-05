# Model API TypeScript

Este es un proyecto de API construido con Node.js, TypeScript y Express. Utiliza Sequelize para la gestión de la base de datos y está estructurado para facilitar la escalabilidad y el mantenimiento.

## Estructura del Proyecto

```
model-api-ts
├── src
│   ├── app.ts                # Punto de entrada de la aplicación
│   ├── server.ts             # Configuración y arranque del servidor
│   ├── config
│   │   └── database.ts       # Configuración de la conexión a la base de datos
│   ├── controllers
│   │   └── index.ts          # Controladores para manejar la lógica de negocio
│   ├── middlewares
│   │   ├── auth.ts           # Middleware de autenticación
│   │   └── upload.ts         # Middleware para carga de archivos
│   ├── routes
│   │   └── index.ts          # Configuración de rutas
│   ├── models
│   │   └── index.ts          # Definición de modelos de Sequelize
│   ├── utils
│   │   └── logger.ts         # Funciones utilitarias para el registro de logs
│   └── data
│       └── seed.ts           # Datos de ejemplo para la base de datos
├── tests
│   ├── dbConnection.test.ts   # Pruebas para la conexión a la base de datos
│   └── serverConfig.test.ts    # Pruebas para la configuración del servidor
├── package.json               # Configuración de npm
├── tsconfig.json              # Configuración de TypeScript
└── README.md                  # Documentación del proyecto
```

## Instalación

1. Clona el repositorio:
   ```
   git clone <url-del-repositorio>
   ```

2. Navega al directorio del proyecto:
   ```
   cd model-api-ts
   ```

3. Instala las dependencias:
   ```
   npm install
   ```

## Ejecución

Para iniciar el servidor en modo desarrollo, utiliza el siguiente comando:
```
npm run dev
```

Para iniciar el servidor en modo producción, utiliza:
```
npm start
```

## Contribución

Las contribuciones son bienvenidas. Si deseas contribuir, por favor sigue estos pasos:

1. Haz un fork del repositorio.
2. Crea una nueva rama (`git checkout -b feature/nueva-caracteristica`).
3. Realiza tus cambios y haz commit (`git commit -m 'Añadir nueva característica'`).
4. Haz push a la rama (`git push origin feature/nueva-caracteristica`).
5. Abre un Pull Request.

## Licencia

Este proyecto está bajo la Licencia MIT. Para más detalles, consulta el archivo LICENSE.