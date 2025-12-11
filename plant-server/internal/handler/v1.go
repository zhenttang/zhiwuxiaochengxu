package handler

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"

	"plant-server/internal/model"
	"plant-server/internal/repository"
	"plant-server/internal/service"
	"plant-server/pkg/response"
)

type V1Handler struct {
	svcs *service.Services
}

func NewV1Handler(svcs *service.Services) *V1Handler {
	return &V1Handler{svcs: svcs}
}

func (h *V1Handler) Health(c *gin.Context) {
	response.OK(c, gin.H{"status": "ok"})
}

func (h *V1Handler) ListCategories(c *gin.Context) {
	list, err := h.svcs.Category.List()
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.OK(c, buildCategoryTree(list))
}

func (h *V1Handler) ListArticles(c *gin.Context) {
	filter := repository.ArticleFilter{
		IDs:         parseCSV(c.Query("ids")),
		CategoryIDs: parseCSV(c.Query("categories")),
		Keyword:     c.Query("q"),
		Difficulty:  c.Query("difficulty"),
		Sunlight:    c.Query("sunlight"),
		Time:        c.Query("time"),
	}
	list, err := h.svcs.Article.List(filter)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.OK(c, list)
}

func (h *V1Handler) GetArticle(c *gin.Context) {
	id := c.Param("id")
	a, err := h.svcs.Article.Get(id)
	if err != nil {
		response.Error(c, http.StatusNotFound, "article not found")
		return
	}
	response.OK(c, a)
}

func (h *V1Handler) ListBookmarks(c *gin.Context) {
	userID := parseUserID(c.Query("userId"))
	ids, err := h.svcs.Bookmark.List(userID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.OK(c, gin.H{"articleIds": ids})
}

func (h *V1Handler) ToggleBookmark(c *gin.Context) {
	var req struct {
		UserID uint `form:"userId" json:"userId"`
	}
	if err := c.ShouldBind(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "invalid user id")
		return
	}
	userID := req.UserID
	if userID == 0 {
		response.Error(c, http.StatusBadRequest, "userId is required")
		return
	}
	articleID := c.Param("id")
	added, err := h.svcs.Bookmark.Toggle(userID, articleID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.OK(c, gin.H{"added": added})
}

func (h *V1Handler) ListSponsors(c *gin.Context) {
	list, err := h.svcs.Sponsor.List()
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.OK(c, list)
}

func parseCSV(v string) []string {
	if v == "" {
		return nil
	}
	parts := strings.Split(v, ",")
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		if s := strings.TrimSpace(p); s != "" {
			out = append(out, s)
		}
	}
	return out
}

func parseUserID(v string) uint {
	if v == "" {
		return 0
	}
	id, _ := strconv.Atoi(v)
	if id < 0 {
		return 0
	}
	return uint(id)
}

type categoryNode struct {
	ID            string        `json:"id"`
	Name          string        `json:"name"`
	EnName        string        `json:"enName"`
	Icon          string        `json:"icon"`
	SubCategories []subCategory `json:"subCategories"`
}

type subCategory struct {
	ID   string `json:"id"`
	Name string `json:"name"`
}

func buildCategoryTree(items []model.Category) []categoryNode {
	parents := make([]categoryNode, 0)
	for _, cat := range items {
		if strings.TrimSpace(cat.ParentID) == "" {
			parents = append(parents, categoryNode{
				ID:     cat.ID,
				Name:   cat.Name,
				EnName: cat.EnName,
				Icon:   cat.Icon,
			})
		}
	}

	for i, parent := range parents {
		for _, cat := range items {
			if cat.ParentID == parent.ID {
				parents[i].SubCategories = append(parents[i].SubCategories, subCategory{
					ID:   cat.ID,
					Name: cat.Name,
				})
			}
		}
	}
	return parents
}
