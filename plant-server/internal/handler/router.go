package handler

import (
	"github.com/gin-gonic/gin"

	"plant-server/internal/config"
	"plant-server/internal/service"
)

// NewRouter builds a gin.Engine with middlewares and routes.
func NewRouter(cfg *config.Config, svcs *service.Services) *gin.Engine {
	r := gin.New()
	r.Use(gin.Recovery())
	r.Use(gin.Logger())

	h := NewV1Handler(svcs)
	api := r.Group("/api/v1")
	{
		api.GET("/health", h.Health)
		api.GET("/categories", h.ListCategories)
		api.GET("/articles", h.ListArticles)
		api.GET("/articles/:id", h.GetArticle)
		api.GET("/bookmarks", h.ListBookmarks)
		api.POST("/bookmarks/:id/toggle", h.ToggleBookmark)
		api.GET("/sponsors", h.ListSponsors)
	}
	return r
}
