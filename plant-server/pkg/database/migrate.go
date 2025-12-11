package database

import (
	"plant-server/internal/model"

	"gorm.io/gorm"
)

// AutoMigrate creates or updates database tables for all models.
func AutoMigrate(db *gorm.DB) error {
	return db.AutoMigrate(
		&model.Article{},
		&model.Category{},
		&model.Sponsor{},
		&model.Bookmark{},
		&model.User{},
	)
}
