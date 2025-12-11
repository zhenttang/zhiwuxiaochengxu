package seed

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"time"

	"gorm.io/datatypes"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"

	"plant-server/internal/model"
)

// Seeder loads structured JSON data into the database for local development.
type Seeder struct {
	db      *gorm.DB
	dataDir string
}

func New(db *gorm.DB, dataDir string) *Seeder {
	return &Seeder{db: db, dataDir: dataDir}
}

// Run performs a best-effort seed for categories, articles, and sponsors.
// If tables already contain rows, it will skip to avoid duplicate data.
func (s *Seeder) Run() error {
	if s.dataDir == "" {
		return errors.New("data directory is empty")
	}

	if err := s.seedCategories(); err != nil {
		return err
	}
	if err := s.seedArticles(); err != nil {
		return err
	}
	if err := s.seedSponsors(); err != nil {
		return err
	}
	return nil
}

func (s *Seeder) seedCategories() error {
	var count int64
	if err := s.db.Model(&model.Category{}).Count(&count).Error; err != nil {
		return fmt.Errorf("count categories: %w", err)
	}
	if count > 0 {
		return nil
	}

	path := filepath.Join(s.dataDir, "categories.json")
	var items []categoryInput
	if err := readJSON(path, &items); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil
		}
		return fmt.Errorf("load categories: %w", err)
	}

	now := time.Now().UTC()
	var records []model.Category
	for _, cat := range items {
		records = append(records, model.Category{
			ID:        cat.ID,
			Name:      cat.Name,
			EnName:    cat.EnName,
			Icon:      cat.Icon,
			CreatedAt: now,
			UpdatedAt: now,
		})
		for _, sub := range cat.SubCategories {
			records = append(records, model.Category{
				ID:        sub.ID,
				Name:      sub.Name,
				ParentID:  cat.ID,
				CreatedAt: now,
				UpdatedAt: now,
			})
		}
	}
	if len(records) == 0 {
		return nil
	}

	return s.db.Clauses(clause.OnConflict{DoNothing: true}).Create(&records).Error
}

func (s *Seeder) seedArticles() error {
	var count int64
	if err := s.db.Model(&model.Article{}).Count(&count).Error; err != nil {
		return fmt.Errorf("count articles: %w", err)
	}
	if count > 0 {
		return nil
	}

	path := filepath.Join(s.dataDir, "articles.json")
	var items []articleInput
	if err := readJSON(path, &items); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil
		}
		return fmt.Errorf("load articles: %w", err)
	}

	var records []model.Article
	for _, in := range items {
		content := normalizeJSON(in.Content, []byte("[]"))
		tags := normalizeTags(in.Tags)
		ts := parseDate(in.Date)
		records = append(records, model.Article{
			ID:         in.ID,
			CategoryID: in.CategoryID,
			Title:      in.Title,
			Subtitle:   in.Subtitle,
			Author:     in.Author,
			ReadTime:   in.ReadTime,
			Difficulty: in.Difficulty,
			Sunlight:   in.Sunlight,
			Cover:      in.Cover,
			Content:    datatypes.JSON(content),
			Tags:       datatypes.JSON(tags),
			CreatedAt:  ts,
			UpdatedAt:  ts,
		})
	}
	if len(records) == 0 {
		return nil
	}

	return s.db.Clauses(clause.OnConflict{DoNothing: true}).Create(&records).Error
}

func (s *Seeder) seedSponsors() error {
	var count int64
	if err := s.db.Model(&model.Sponsor{}).Count(&count).Error; err != nil {
		return fmt.Errorf("count sponsors: %w", err)
	}
	if count > 0 {
		return nil
	}

	path := filepath.Join(s.dataDir, "sponsors.json")
	var items []sponsorInput
	if err := readJSON(path, &items); err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil
		}
		return fmt.Errorf("load sponsors: %w", err)
	}

	var records []model.Sponsor
	for _, in := range items {
		ts := parseDate(in.Date)
		records = append(records, model.Sponsor{
			ID:        in.ID,
			Name:      in.Name,
			Amount:    in.Amount,
			Date:      ts,
			Message:   in.Message,
			CreatedAt: ts,
		})
	}
	if len(records) == 0 {
		return nil
	}

	return s.db.Clauses(clause.OnConflict{DoNothing: true}).Create(&records).Error
}

type categoryInput struct {
	ID            string `json:"id"`
	Name          string `json:"name"`
	EnName        string `json:"enName"`
	Icon          string `json:"icon"`
	SubCategories []struct {
		ID   string `json:"id"`
		Name string `json:"name"`
	} `json:"subCategories"`
}

type articleInput struct {
	ID         string          `json:"id"`
	CategoryID string          `json:"categoryId"`
	Title      string          `json:"title"`
	Subtitle   string          `json:"subtitle"`
	Author     string          `json:"author"`
	Date       string          `json:"date"`
	ReadTime   int             `json:"readTime"`
	Difficulty string          `json:"difficulty"`
	Sunlight   string          `json:"sunlight"`
	Cover      string          `json:"cover"`
	Content    json.RawMessage `json:"content"`
	Tags       []string        `json:"tags"`
}

type sponsorInput struct {
	ID      uint   `json:"id"`
	Name    string `json:"name"`
	Amount  string `json:"amount"`
	Date    string `json:"date"`
	Message string `json:"message"`
}

func parseDate(v string) time.Time {
	if v == "" {
		return time.Now().UTC()
	}
	layouts := []string{time.RFC3339, "2006-01-02", "2006-01-02 15:04:05"}
	for _, layout := range layouts {
		if t, err := time.Parse(layout, v); err == nil {
			return t.UTC()
		}
	}
	return time.Now().UTC()
}

func normalizeJSON(raw json.RawMessage, def []byte) []byte {
	if len(raw) == 0 {
		return def
	}
	return raw
}

func normalizeTags(tags []string) []byte {
	if len(tags) == 0 {
		return []byte("[]")
	}
	b, err := json.Marshal(tags)
	if err != nil {
		return []byte("[]")
	}
	return b
}

func readJSON(path string, out interface{}) error {
	data, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	return json.Unmarshal(data, out)
}
