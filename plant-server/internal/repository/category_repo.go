package repository

import (
	"plant-server/internal/model"

	"gorm.io/gorm"
)

type categoryRepo struct {
	db *gorm.DB
}

func (r *categoryRepo) ListAll() ([]model.Category, error) {
	var list []model.Category
	if err := r.db.Order("parent_id = '' DESC, created_at ASC").Find(&list).Error; err != nil {
		return nil, err
	}
	return list, nil
}
