# ProyectoFinal-TalentoTech

# API de Tienda de Mascotas (Node.js + Express + Firestore + Vercel)

API REST desarrollada con **Node.js**, **Express** y **Firebase Firestore** y alojada en **Vercel** para gestionar el catálogo de productos de una tienda de mascotas, con autenticación mediante **JWT** y validación de datos.

## Tecnologías utilizadas

- **Node.js** y **Express** para el servidor y las rutas HTTP.
- **Firebase Firestore** (SDK modular) como base de datos en la nube.
- **JSON Web Tokens (`jsonwebtoken`)** para proteger las rutas de escritura.
- **Postman** para probar los endpoints.
- **Vercel** para verlo de manera online.

## Iniciar el proyecto

```shell
npm init -y
```

## Paquetes

```shell
npm i express cors dotenv firebase jsonwebtoken
```

## Ejecutar el proyecto

```shell
npm run dev
```

El servidor queda disponible en http://localhost:3000

# End Point principales

1-Iniciar sesión (obtener token)
Método: POST

Valida las credenciales y devuelve un Bearer Token

URL: http://localhost:3000/auth/login

Body (JSON):

{
"email": "admin@ejemplo.com",
"password": "tu_password_segura"
}

2. Listar todos los productos
   Método: GET

URL: http://localhost:3000/api/products

3. Obtener un producto por ID
   Método: GET

URL: http://localhost:3000/api/products/:id

4. Crear un producto (requiere token)
   Método: POST

URL: http://localhost:3000/api/products/create

Headers: Authorization: Bearer <token>

Body (JSON):

JSON
{
"name": "Alimento balanceado adulto",
"category": "perro",
"description": "Alimento completo para perros adultos",
"price": 15000,
"image": "[https://i.ibb.co/ejemplo/producto.png](https://i.ibb.co/ejemplo/producto.png)"
} 5. Actualizar un producto por ID (requiere token)
Método: PUT

URL: http://localhost:3000/api/products/:id

Headers: Authorization: Bearer <token>

Body (JSON):

JSON
{
"name": "Alimento balanceado actualizado",
"category": "gato",
"description": "Descripción actualizada",
"price": 18000,
"image": "[https://i.ibb.co/ejemplo/producto-gato.png](https://i.ibb.co/ejemplo/producto-gato.png)"
} 6. Eliminar un producto por ID
Método: DELETE

URL: http://localhost:3000/api/products/:id

---

# Autor

Marisa Segura — @MarisaSeg


