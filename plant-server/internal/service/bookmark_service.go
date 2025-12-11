package service

import "plant-server/internal/repository"

type BookmarkService interface {
	List(userID uint) ([]string, error)
	Toggle(userID uint, articleID string) (added bool, err error)
}

type bookmarkService struct {
	repo repository.BookmarkRepository
}

func (s *bookmarkService) List(userID uint) ([]string, error) {
	items, err := s.repo.ListByUser(userID)
	if err != nil {
		return nil, err
	}
	ids := make([]string, 0, len(items))
	for _, it := range items {
		ids = append(ids, it.ArticleID)
	}
	return ids, nil
}

func (s *bookmarkService) Toggle(userID uint, articleID string) (bool, error) {
	return s.repo.Toggle(userID, articleID)
}

