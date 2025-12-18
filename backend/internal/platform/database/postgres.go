package database

import (
	"database/sql"
	"fmt"
	"log"
	"time"

	_ "github.com/lib/pq"
)

// Connect realiza la conexión con reintentos (patrón robusto para Docker)
func Connect(connStr string) (*sql.DB, error) {
	var db *sql.DB
	var err error

	for i := 0; i < 15; i++ {
		db, err = sql.Open("postgres", connStr)
		if err == nil {
			if err = db.Ping(); err == nil {
				log.Println("✅ DB Conectada")
				return db, nil
			}
		}
		log.Printf("⏳ Esperando DB... (%d/15)", i+1)
		time.Sleep(2 * time.Second)
	}
	return nil, fmt.Errorf("no se pudo conectar a la BD: %w", err)
}
