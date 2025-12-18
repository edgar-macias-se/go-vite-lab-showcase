package main

import (
	"log"
	"os"

	"github.com/edgar-macias-se/lab-showcase/internal/platform/database"
	"github.com/edgar-macias-se/lab-showcase/internal/wallet"

	"github.com/gin-contrib/static"
	"github.com/gin-gonic/gin"
)

func main() {
	// 1. Configuración e Infra
	connStr := os.Getenv("DATABASE_URL")
	if connStr == "" {
		connStr = "postgres://user:password@db:5432/theheist?sslmode=disable"
	}

	db, err := database.Connect(connStr)
	if err != nil {
		log.Fatal(err)
	}

	// 2. Inicialización de Features (Dependency Injection manual)
	walletRepo := wallet.NewRepository(db)
	if err := walletRepo.InitSchema(); err != nil {
		log.Fatal("Error migrando DB:", err)
	}

	walletService := wallet.NewService(walletRepo)
	walletHandler := wallet.NewHandler(walletService)

	// 3. Router
	r := gin.Default()
	r.Use(static.Serve("/", static.LocalFile("./public", true)))

	api := r.Group("/api")
	{
		// Cada feature registra sus propias rutas
		walletHandler.RegisterRoutes(api)
	}

	// 4. Run
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	log.Println("🚀 Server running on port", port)
	r.Run(":" + port)
}
