package wallet

import (
	"github.com/gin-gonic/gin"
)

type Handler struct {
	svc *Service
}

func NewHandler(svc *Service) *Handler {
	return &Handler{svc: svc}
}

func (h *Handler) RegisterRoutes(r *gin.RouterGroup) {
	r.GET("/balance", h.getBalance)
	r.POST("/redeem", h.redeem)
	r.POST("/reset", h.reset)
}

func (h *Handler) getBalance(c *gin.Context) {
	bal, err := h.svc.GetBalance(1) // Hardcodeado User 1
	if err != nil {
		c.JSON(500, gin.H{"error": "DB Error"})
		return
	}
	c.JSON(200, gin.H{"balance": bal})
}

func (h *Handler) redeem(c *gin.Context) {
	msg, err := h.svc.Redeem(1, 10) // Compra de $10
	if err != nil {
		c.JSON(400, gin.H{"error": err.Error()})
		return
	}
	c.JSON(200, gin.H{"message": msg})
}

func (h *Handler) reset(c *gin.Context) {
	h.svc.ResetAccount(1)
	c.JSON(200, gin.H{"message": "Reset OK"})
}
