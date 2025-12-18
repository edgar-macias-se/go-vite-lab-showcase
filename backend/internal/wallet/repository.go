package wallet 

import (
	"database/sql"
)

type Repository struct {
	db *sql.DB
}

func NewRepository(db *sql.DB) *Repository{
	return &Repository{db:db}
}

func (r *Repository) InitSchema() error {
	q := `CREATE TABLE IF NOT EXISTS wallets (user_id SERIAL PRIMARY KEY, balance INT NOT NULL);
	      INSERT INTO wallets (user_id, balance) VALUES (1, 100) ON CONFLICT DO NOTHING;`
	_, err := r.db.Exec(q)
	return err
}

func (r *Repository) GetBalance(userID int) (int, error) {
	var bal int
	err := r.db.QueryRow("SELECT balance FROM wallets WHERE user_id = $1", userID).Scan(&bal)
	return bal, err
}

func (r *Repository) DeductBalance(userID int, amount int) error {
	_, err := r.db.Exec("UPDATE wallets SET balance = balance - $1 WHERE user_id = $2", amount, userID)
	return err
}

func (r *Repository) ResetBalance(userID int) error {
	_, err := r.db.Exec("UPDATE wallets SET balance = 100 WHERE user_id = $1", userID)
	return err
}
