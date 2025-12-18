package wallet

import (
	"fmt"
	"time"
)

type Wallet struct {
	UserID  int `json:"user_id"`
	Balance int `json:"balance"`
}

type Service struct {
	repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{
		repo: repo,
	}
}

func (s *Service) GetBalance(userID int) (int, error) {
	return s.repo.GetBalance(userID)
}

func (s *Service) ResetAccount(userID int) error {
	return s.repo.ResetBalance(userID)
}

// This method type has the showcase vulnerability RACE CONDITION
// as it didn't use locks neither SERIALIZABLE transaction, allowing the attack.
func (s *Service) Redeem(userID int, amount int) (string, error) {
	balance, err := s.repo.GetBalance(userID)
	if err != nil {
		return "", err
	}

	if balance < amount {
		return "", fmt.Errorf("insufficient funds: have %d, need %d", balance, amount)
	}

	time.Sleep(150 * time.Millisecond)

	if err := s.repo.DeductBalance(userID, amount); err != nil {
		return "", err
	}

	return fmt.Sprintf("Success! New balance %d", balance-amount), nil
}
