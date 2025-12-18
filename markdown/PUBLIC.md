# 🏁 Lab Showcase: Race Conditions (The Heist)

Bienvenido al sistema "The Vault". Este sistema utiliza Go y PostgreSQL, tecnologías conocidas por su velocidad y robustez. Sin embargo, ¿puede la velocidad jugar en su contra?

## 🎯 Tu Misión

Tienes **$100** en tu cuenta. Cada tarjeta de regalo cuesta **$10**.

1. **Uso Normal:** Si haces clic en "Comprar Tarjeta" pausadamente, podrás comprar exactamente 10 tarjetas hasta llegar a $0.
2. **El Golpe (The Heist):** Utiliza el botón **TURBO ATAQUE**.
   * Este botón envía 15 solicitudes de compra al mismo tiempo (concurrentes).
   * El servidor verifica si tienes saldo para CADA una de ellas.
   * Debido a un fallo de "Time-of-Check to Time-of-Use", todas las verificaciones pasan antes de que se descuente el dinero.

**Resultado Esperado:** Terminarás comprando 15 tarjetas ($150 de valor) con solo $100, dejando el banco en bancarrota (o la cuenta en negativo si el tipo de dato lo permite).

---

## 🚀 Guía Premium: Arquitectura Hexagonal y Bloqueos

En la **Guía Premium**, refactorizamos este código espagueti a una **Arquitectura Hexagonal (Ports & Adapters)** limpia y segura. Aprenderás:

1. **Transacciones DB:** Cómo usar `Tx` en Go para asegurar atomicidad.
2. **Row Locking:** La diferencia entre `SELECT` y `SELECT ... FOR UPDATE` en PostgreSQL para bloquear filas y prevenir lecturas sucias durante la transacción.
3. **Clean Architecture:** Desacoplar tu lógica de negocio (Use Cases) de la base de datos y el framework web.

> *"La concurrencia es difícil. Hacerla segura es un arte."*

👉 **[Ver Código Seguro con Mutex y Transacciones]**