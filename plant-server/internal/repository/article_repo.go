package repository

import (
	"strings"

	"gorm.io/gorm"

	"plant-server/internal/model"
)

type articleRepo struct {
	db *gorm.DB
}

func (r *articleRepo) List(f ArticleFilter) ([]model.Article, error) {
	tx := r.db.Model(&model.Article{})

	if len(f.IDs) > 0 {
		tx = tx.Where("id IN ?", f.IDs)
	}
	if len(f.CategoryIDs) > 0 {
		tx = tx.Where("category_id IN ?", f.CategoryIDs)
	}
	if f.Keyword != "" {
		like := "%" + f.Keyword + "%"
		tx = tx.Where("title LIKE ? OR subtitle LIKE ? OR tags LIKE ?", like, like, like)
	}
	if f.Difficulty != "" && f.Difficulty != "All" {
		tx = tx.Where("difficulty = ?", f.Difficulty)
	}
	if f.Sunlight != "" && f.Sunlight != "All" {
		tx = tx.Where("sunlight = ?", f.Sunlight)
	}
	if f.Time == "Short" {
		tx = tx.Where("read_time < ?", 5)
	} else if f.Time == "Long" {
		tx = tx.Where("read_time >= ?", 5)
	}

	var list []model.Article
	if err := tx.Order("created_at DESC").Find(&list).Error; err != nil {
		return nil, err
	}
	return list, nil
}

func (r *articleRepo) FindByID(id string) (*model.Article, error) {
	var a model.Article
	if err := r.db.First(&a, "id = ?", strings.TrimSpace(id)).Error; err != nil {
		return nil, err
	}
	return &a, nil
}
