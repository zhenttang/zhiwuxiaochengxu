package repository

import (
	"gorm.io/gorm"

	"plant-server/internal/model"
)

type ArticleRepository interface {
	List(filter ArticleFilter) ([]model.Article, error)
	FindByID(id string) (*model.Article, error)
}

type BookmarkRepository interface {
	ListByUser(userID uint) ([]model.Bookmark, error)
	Toggle(userID uint, articleID string) (added bool, err error)
}

type SponsorRepository interface {
	ListAll() ([]model.Sponsor, error)
}

type CategoryRepository interface {
	ListAll() ([]model.Category, error)
}

type ArticleFilter struct {
	IDs         []string
	CategoryIDs []string
	Keyword     string
	Difficulty  string
	Sunlight    string
	Time        string // Short/Long
}

type Repositories struct {
	Article  ArticleRepository
	Bookmark BookmarkRepository
	Sponsor  SponsorRepository
	Category CategoryRepository
}

func NewRepositories(db *gorm.DB) *Repositories {
	return &Repositories{
		Article:  &articleRepo{db: db},
		Bookmark: &bookmarkRepo{db: db},
		Sponsor:  &sponsorRepo{db: db},
		Category: &categoryRepo{db: db},
	}
}
