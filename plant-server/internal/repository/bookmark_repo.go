package repository

import (
	"gorm.io/gorm"

	"plant-server/internal/model"
)

type bookmarkRepo struct {
	db *gorm.DB
}

func (r *bookmarkRepo) ListByUser(userID uint) ([]model.Bookmark, error) {
	var list []model.Bookmark
	if err := r.db.Where("user_id = ?", userID).Order("created_at DESC").Find(&list).Error; err != nil {
		return nil, err
	}
	return list, nil
}

func (r *bookmarkRepo) Toggle(userID uint, articleID string) (bool, error) {
	var bm model.Bookmark
	err := r.db.Where("user_id = ? AND article_id = ?", userID, articleID).First(&bm).Error
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			// create
			bm = model.Bookmark{UserID: userID, ArticleID: articleID}
			if err := r.db.Create(&bm).Error; err != nil {
				return false, err
			}
			return true, nil
		}
		return false, err
	}
	// exists: delete
	if err := r.db.Delete(&bm).Error; err != nil {
		return false, err
	}
	return false, nil
}

