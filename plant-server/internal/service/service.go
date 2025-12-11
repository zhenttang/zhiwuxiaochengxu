package service

import "plant-server/internal/repository"

type Services struct {
	Article  ArticleService
	Bookmark BookmarkService
	Sponsor  SponsorService
	Category CategoryService
}

func NewServices(r *repository.Repositories) *Services {
	return &Services{
		Article:  &articleService{repo: r.Article},
		Bookmark: &bookmarkService{repo: r.Bookmark},
		Sponsor:  &sponsorService{repo: r.Sponsor},
		Category: &categoryService{repo: r.Category},
	}
}
