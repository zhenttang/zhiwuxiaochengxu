package repository

import (
	"plant-server/internal/model"

	"gorm.io/gorm"
)

type sponsorRepo struct {
	db *gorm.DB
}

func (r *sponsorRepo) ListAll() ([]model.Sponsor, error) {
	var list []model.Sponsor
	if err := r.db.Order("date DESC").Find(&list).Error; err != nil {
		return nil, err
	}
	return list, nil
}

